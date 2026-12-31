/**
 * surfer_tab.ts: o Surfer dentro de uma aba do editor.
 *
 * COMO FUNCIONA
 * -------------
 * O Surfer e um binario nativo (Rust/egui) e nao ha como embutir uma janela
 * Win32 numa aba do Electron sem gambiarra. O caminho suportado pelo proprio
 * projeto e outro: ele compila tambem para WebAssembly (o upstream mantem
 * app.surfer-project.org rodando exatamente esse build), e o MESMO exe que ja
 * embarcamos tem um modo servidor headless (`surfer-aurora.exe server`) feito
 * para um cliente ver a onda que ele serve.
 *
 * A aba junta as pontas atraves de UM servidor HTTP local (Node, 127.0.0.1,
 * porta efemera), que serve tres coisas na MESMA origem:
 *
 *   /web/…          o bundle WASM do fork (cliente Surfer)
 *   /srv/<id>/…     proxy para o surver daquela aba (http://127.0.0.1:P/TOKEN/…)
 *   /layout/<id>    o .sucl ou .surf.ron curado daquela onda
 *
 * POR QUE UM SERVIDOR HTTP E NAO UM ESQUEMA CUSTOM (aurora-surfer://)
 * -------------------------------------------------------------------
 * A primeira versao servia o bundle por um protocol handler, como o
 * aurora-preview://. Quebrou no primeiro teste real, e quebrou por design: a
 * pagina em `aurora-surfer://web` buscando a onda em `http://127.0.0.1:P` e um
 * fetch ENTRE ORIGENS, o surver nao manda CORS nenhum, e o navegador corta com
 * "TypeError: Failed to fetch" antes de um byte sair do fio. Com tudo na mesma
 * origem http, o CORS deixa de existir por construcao — e o cliente Rust
 * (reqwest) fala http sem discussao, o que um esquema inventado nao garante.
 *
 * O parsing pesado do FST/VCD continua nativo no surver; o proxy so repassa
 * bytes na propria maquina. A latencia extra e local e irrelevante perto do
 * parse, e e o preco de nao precisar de um exe novo com CORS para a aba
 * funcionar com o binario v0.7.0-nips.7 ja embarcado.
 *
 * CICLO DE VIDA
 * -------------
 * O servidor HTTP nasce no primeiro serve e vive ate a IDE fechar; e um so
 * para todas as abas. Cada aba tem o SEU surver (spawnTracked, morre com a
 * aba via surfer-tab:stop e com a IDE via stopAllToolchain). Os ids de proxy
 * e de layout sao aleatorios por launch; fechar a aba os revoga.
 *
 * O token do surver importa mesmo em 127.0.0.1: qualquer processo local pode
 * falar com a porta, e o token (aleatorio, nunca logado) e o que impede um
 * processo qualquer de ler a onda. O proxy o mantem: o id aleatorio do path
 * cumpre o mesmo papel na porta do nosso servidor.
 */

import type { ChildProcess } from 'node:child_process';
import type { AddressInfo } from 'node:net';
import path from 'node:path';
import fs from 'node:fs';
import http from 'node:http';
import crypto from 'node:crypto';
import { ipcMain, BrowserWindow } from 'electron';
import log from 'electron-log';

import { componentsPath } from '../paths.js';
import { isAllowed } from '../compile/binary_allowlist.js';
import { spawnTracked } from '../process_registry.js';
import { killProcessSilently } from '../utils.js';
import { surferBootDeadlineMs } from '../net/timeouts.js';

/** Raiz do bundle web do Surfer (cliente WASM). */
function webRoot() {
  return path.join(componentsPath, 'Packages', 'surfer', 'web');
}

/** O bundle web esta instalado? O renderer pergunta antes de abrir a aba. */
function hasWebBundle() {
  try {
    return fs.existsSync(path.join(webRoot(), 'index.html'));
  } catch (_) {
    return false;
  }
}

/**
 * A politica da pagina WASM. Vai como header em TUDO que o servidor local
 * responde. connect-src 'self' basta: com o proxy, o cliente nunca fala com
 * outra origem. 'wasm-unsafe-eval' instancia o .wasm; 'unsafe-inline' e o
 * script de boot que o trunk gera dentro do index.html.
 */
const SURFER_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

/**
 * So o que um bundle trunk contem de verdade, mais os layouts.
 */
const MIME: Record<string,string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.wasm': 'application/wasm',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.sucl': 'text/plain; charset=utf-8',
  '.ron': 'text/plain; charset=utf-8',
};

/**
 * O que um serve registrou nos mapas globais, para o stop revogar TUDO junto.
 * `docIds` e `layoutIds` existem porque inlineDocs e layouts cresciam a cada
 * serve e nunca encolhiam: recompilar com a aba aberta acumulava texto na
 * memoria do main ate a IDE fechar.
 */
interface ServidorDaAba {
  child: ChildProcess;
  proxyId: string;
  docIds: string[];
  layoutIds: string[];
  saveId: string | null;
}

/**
 * Surfers headless vivos: tabId → ServidorDaAba.
 */
const servers: Map<string,ServidorDaAba> = new Map();

/**
 * Alvos do proxy: proxyId → { base do surver, aba a que ele pertence }.
 * A aba entra aqui para o primeiro pedido da onda poder avisar o renderer de
 * que os bytes chegaram, que e o unico sinal honesto de "esta carregando" que
 * temos de fora do WASM do Surfer.
 *
 * `estadoEntregue` liga quando o cliente busca o estado (.surf.ron) da onda, e
 * muda o que o proxy responde dali em diante (ver semArquivos).
 */
interface AlvoDoProxy { base: string; tabId: string; estadoEntregue: boolean }
const proxies: Map<string, AlvoDoProxy> = new Map();

/** Abas que ja avisaram que a onda foi servida, para avisar uma vez so. */
const ondasServidas = new Set();

/**
 * Layouts expostos: layoutId → caminho absoluto (.sucl ou .surf.ron), e o alvo
 * do proxy da mesma aba quando o layout e um estado.
 */
const layouts: Map<string, { caminho: string; alvo: AlvoDoProxy | null }> = new Map();

/**
 * Documentos servidos direto da memoria: id → texto. Carrega o arquivo de
 * comandos de startup composto por launch e os decode maps (trad_*.txt), que
 * chegam do renderer como {name, content} e nunca tocam o disco.
 */
const inlineDocs: Map<string,string> = new Map();

/**
 * Alvos de salvamento de estado: saveId → { path, tabId }. O cliente WASM
 * POSTa o .surf.ron aqui (comando state_save_url_set do fork) e o main grava
 * no projeto e avisa o renderer, que registra o layout como ativo.
 */
const saveTargets: Map<string,{ path: string; tabId: string; }> = new Map();

/** Origem do servidor local (http://127.0.0.1:porta), '' enquanto nao subiu.
 * O Server em si nao precisa de referencia: vive ate o processo main morrer,
 * e derrubar a IDE derruba a porta junto. */
let origin = '';

/** True para qualquer URL servida pelo nosso servidor local. */
function isSurferTabUrl(url: string) {
  return !!origin && typeof url === 'string' && url.startsWith(`${origin}/`);
}

/**
 * O script que entra na pagina do Surfer para ela redesenhar quando o layout
 * chega.
 *
 * O Surfer so desenha quando algo pede. O `load_state_from_url` do nosso fork
 * entrega o layout ao programa e nao pede desenho (os outros dois comandos do
 * startup pedem, porque ligam a barra de progresso), entao a aba ficava na tela
 * de boas-vindas ate o mouse passar por cima (#424). `id_of_name` e a funcao
 * que a pagina ja exporta e que pede um desenho sem mudar nada: consulta um
 * nome que nao existe.
 *
 * O pedido se repete porque o navegador avisa que o arquivo chegou antes de o
 * WASM terminar de le-lo, e o tempo dessa leitura cresce com o layout. Pedir
 * um desenho a mais nao custa nada que se veja.
 */
export const REDESENHAR_COM_O_LAYOUT = `<script>
new PerformanceObserver((lista) => {
  if (!lista.getEntries().some((e) => new URL(e.name).pathname.startsWith('/layout/'))) return;
  for (const ms of [0, 100, 300, 1000, 3000]) setTimeout(() => window.id_of_name?.(''), ms);
}).observe({ type: 'resource', buffered: true });
</script>
`;

/** A pagina do pacote com o script acima, antes do fim do corpo. */
export function comRedesenho(html: string): string {
  const fim = html.lastIndexOf('</body>');
  return fim < 0 ? html + REDESENHAR_COM_O_LAYOUT : html.slice(0, fim) + REDESENHAR_COM_O_LAYOUT + html.slice(fim);
}

/**
 * Responde um arquivo estatico do bundle web. A pagina sai com o script do
 * redesenho; o resto sai como esta no disco.
 */
function serveWebFile(rel: string, res: import('http').ServerResponse) {
  const root = webRoot();
  const target = path.resolve(root, rel);
  // path.resolve ja colapsou qualquer `..`; isto barra sair da raiz.
  if (target !== root && !target.startsWith(root + path.sep)) {
    res.writeHead(403); res.end('Forbidden'); return;
  }
  fs.promises.readFile(target).then((body) => {
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(target).toLowerCase()] || 'application/octet-stream',
      'Content-Security-Policy': SURFER_CSP,
      'Cache-Control': 'no-store',
    });
    res.end(target === path.join(root, 'index.html') ? comRedesenho(body.toString('utf8')) : body);
  }).catch(() => { res.writeHead(404); res.end('Not found'); });
}

/**
 * A resposta de get_status sem a lista de arquivos.
 *
 * O cliente do Surfer pergunta a situacao do servidor a cada 250 ms enquanto le
 * a onda, e a ultima resposta pode chegar depois do layout. Carregar um estado
 * troca o estado inteiro do cliente, inclusive a lembranca de qual arquivo do
 * servidor esta aberto; com a lembranca vazia e um arquivo na lista, ele abre
 * esse arquivo de novo, do zero, e o layout some (#424). Com a lista vazia ele
 * nao faz nada, que e o certo: a onda ja esta aberta.
 */
export function semArquivos(status: string): string {
  try {
    return JSON.stringify({ ...JSON.parse(status), file_infos: [] });
  } catch (_) {
    return status;
  }
}

/**
 * Repassa uma requisicao ao surver da aba. So GET (e tudo que o protocolo do
 * surver usa) e so para o alvo REGISTRADO — o cliente nunca escolhe host nem
 * porta, so o resto do caminho depois do id.
 */
function serveProxy(proxyId: string, rest: string, res: import('http').ServerResponse) {
  const alvo = proxies.get(proxyId);
  if (!alvo) { res.writeHead(404); res.end('Unknown proxy'); return; }
  const { base, tabId } = alvo;
  // O endereco da onda sem mais nada e o primeiro pedido de quem abre: a pagina
  // recomecou (um iframe que muda de lugar recarrega), e precisa da lista.
  if (!rest) alvo.estadoEntregue = false;
  const upstream = `${base}${rest}`;
  http.get(upstream, (up) => {
    // Os headers do surver passam adiante: o cliente identifica um surver
    // pelo header proprio dele (HTTP_SERVER_KEY), e sem repasse a deteccao
    // regrediria para "arquivo estatico" e o protocolo incremental sumiria.
    const headers = { ...up.headers, 'content-security-policy': SURFER_CSP };
    delete headers['access-control-allow-origin']; // mesma origem, sem CORS
    if (rest === '/get_status') {
      let corpo = '';
      up.setEncoding('utf8');
      up.on('data', (c) => { corpo += c; });
      up.on('end', () => {
        // Conferido aqui, e nao quando o pedido entrou: o estado pode ter saido
        // enquanto o surver respondia.
        delete headers['content-length'];
        res.writeHead(up.statusCode || 502, headers);
        res.end(alvo.estadoEntregue ? semArquivos(corpo) : corpo);
      });
      return;
    }
    res.writeHead(up.statusCode || 502, headers);
    // O cliente WASM buscou a onda por aqui: quando a resposta termina, os
    // bytes estao com ele e o que falta e so o desenho. E a deixa para a aba
    // tirar o indicador de carregamento. Uma vez por aba; o cliente pede o
    // arquivo em pedacos e um aviso por pedaco seria ruido.
    res.on('finish', () => {
      if (!tabId || ondasServidas.has(tabId)) return;
      ondasServidas.add(tabId);
      for (const win of BrowserWindow.getAllWindows()) {
        try {
          if (!win.isDestroyed()) win.webContents.send('surfer-tab:wave-served', { tabId });
        } catch (_) { /* janela fechando */ }
      }
    });
    up.pipe(res);
  }).on('error', (e) => {
    log.warn('[surfer-tab] proxy falhou:', e?.message || e);
    res.writeHead(502); res.end('Bad gateway');
  });
}

/** Sobe o servidor local uma unica vez. Devolve a origem. */
function ensureHttpServer(): Promise<string> {
  if (origin) return Promise.resolve(origin);
  return new Promise((resolve, reject) => {
    const srv = http.createServer((req, res) => {
      try {
        const url = new URL(req.url || '/', 'http://127.0.0.1');
        const p = decodeURIComponent(url.pathname);
        if (p.startsWith('/web/')) { serveWebFile(p.slice('/web/'.length), res); return; }
        if (p.startsWith('/srv/')) {
          const [id, ...rest] = p.slice('/srv/'.length).split('/');
          serveProxy(id, rest.length ? `/${rest.join('/')}` : '', res);
          return;
        }
        if (p.startsWith('/savestate/') && req.method === 'POST') {
          const id = p.slice('/savestate/'.length).split('/')[0];
          const target = saveTargets.get(id);
          if (!target) { res.writeHead(404); res.end('Unknown save target'); return; }
          const chunks: Buffer[] = [];
          let size = 0;
          req.on('data', (c) => {
            size += c.length;
            // Um estado real tem dezenas de KB; 64 MB e um teto de sanidade
            // contra um cliente quebrado, nao um limite de uso.
            if (size > 64 * 1024 * 1024) { req.destroy(); return; }
            chunks.push(c);
          });
          req.on('end', () => {
            const body = Buffer.concat(chunks);
            // Escrita atomica (tmp + rename): o proximo launch pode ler este
            // arquivo a qualquer momento e nunca pode ver um estado partido.
            const tmp = `${target.path}.aurora.tmp`;
            fs.promises.writeFile(tmp, body)
              .then(() => fs.promises.rename(tmp, target.path))
              .then(() => {
                res.writeHead(200); res.end('ok');
                for (const win of BrowserWindow.getAllWindows()) {
                  try {
                    if (!win.isDestroyed()) {
                      win.webContents.send('surfer-tab:state-saved', {
                        tabId: target.tabId, path: target.path,
                      });
                    }
                  } catch (_) { /* janela fechando */ }
                }
              })
              .catch((e) => {
                log.warn('[surfer-tab] falha gravando estado:', e?.message || e);
                res.writeHead(500); res.end('write failed');
              });
          });
          req.on('error', () => { try { res.writeHead(500); res.end(); } catch (_) { /* ja fechou */ } });
          return;
        }
        if (p.startsWith('/doc/')) {
          // /doc/<id>/<resto>: o resto e ignorado aqui; ele existe para o
          // cliente — o fallback de nome do mapping translator e o ultimo
          // segmento da URL, entao /doc/<id>/<nome-do-mapping> registra o
          // tradutor com o nome que o .surf.ron referencia.
          const id = p.slice('/doc/'.length).split('/')[0];
          const doc = inlineDocs.get(id);
          if (doc === undefined) { res.writeHead(404); res.end('Doc not registered'); return; }
          res.writeHead(200, {
            'Content-Type': 'text/plain; charset=utf-8',
            'Content-Security-Policy': SURFER_CSP,
            'Cache-Control': 'no-store',
          });
          res.end(doc);
          return;
        }
        if (p.startsWith('/layout/')) {
          const found = layouts.get(p.slice('/layout/'.length));
          if (!found) { res.writeHead(404); res.end('Layout not registered'); return; }
          if (found.alvo) found.alvo.estadoEntregue = true;
          fs.promises.readFile(found.caminho).then((body) => {
            res.writeHead(200, {
              'Content-Type': 'text/plain; charset=utf-8',
              'Content-Security-Policy': SURFER_CSP,
              'Cache-Control': 'no-store',
            });
            res.end(body);
          }).catch(() => { res.writeHead(404); res.end('Not found'); });
          return;
        }
        res.writeHead(404); res.end('Not found');
      } catch (e) {
        log.warn('[surfer-tab] request invalida:', (e as Error | null)?.message || e);
        res.writeHead(400); res.end('Bad request');
      }
    });
    srv.once('error', reject);
    // Porta efemera SO em 127.0.0.1: nada disto e visivel na rede.
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address() as AddressInfo;
      origin = `http://127.0.0.1:${addr.port}`;
      log.info('[surfer-tab] servidor local em', origin);
      resolve(origin);
    });
  });
}

/** Uma porta livre para o surver, entregue pelo sistema. */
function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const srv = http.createServer();
    srv.once('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address() as AddressInfo;
      srv.close(() => resolve(addr.port));
    });
  });
}

/**
 * Espera o surver responder com a onda carregada. O get_status devolve
 * last_load_ok por arquivo; sem essa espera o iframe abriria antes do parse e
 * mostraria erro de conexao em vez de barra de progresso.
 */
function waitForServer(port: number, token: string, timeoutMs: number): Promise<{ ok: boolean; error?: string; }> {
  const deadline = Date.now() + timeoutMs;
  return new Promise((resolve) => {
    const tick = () => {
      const req = http.get(
        { host: '127.0.0.1', port, path: `/${token}/get_status`, timeout: 2000 },
        (res) => {
          let body = '';
          res.on('data', (c) => { body += c; });
          res.on('end', () => {
            try {
              const status = JSON.parse(body);
              const info = status?.file_infos?.[0];
              if (info && info.last_load_ok === true && info.reloading !== true) {
                resolve({ ok: true });
                return;
              }
            } catch (_) { /* ainda subindo */ }
            retry();
          });
        },
      );
      req.on('error', retry);
      req.on('timeout', () => { req.destroy(); retry(); });
    };
    const retry = () => {
      if (Date.now() > deadline) {
        resolve({ ok: false, error: `surfer server did not load the wave within ${Math.round(timeoutMs / 1000)}s` });
        return;
      }
      setTimeout(tick, 250);
    };
    tick();
  });
}

/** Derruba o surver de uma aba e revoga os ids dela. */
async function stopServer(tabId: string) {
  const entry = servers.get(tabId);
  if (!entry) return;
  servers.delete(tabId);
  proxies.delete(entry.proxyId);
  ondasServidas.delete(tabId);
  if (entry.saveId) saveTargets.delete(entry.saveId);
  for (const id of entry.docIds || []) inlineDocs.delete(id);
  for (const id of entry.layoutIds || []) layouts.delete(id);
  const { child } = entry;
  if (child && child.exitCode === null && !child.killed && child.pid) {
    try { await killProcessSilently(child.pid); } catch (_) { /* best-effort */ }
  }
}

function register() {
  /**
   * Sobe (ou troca) o surver de uma aba e devolve a URL da pagina.
   * { surferBin, waveFile, tabId, suclFile?, stateFile? } →
   * { success, pageUrl?, message? }
   */
  ipcMain.handle('surfer-tab:serve', async (_e, options) => {
    const { surferBin, waveFile, tabId, suclFile, stateFile, mappings, stateSavePath } = options || {};
    if (!surferBin || !waveFile || !tabId) {
      return { success: false, message: 'surfer-tab:serve requires { surferBin, waveFile, tabId }' };
    }
    if (!hasWebBundle()) {
      return { success: false, message: 'surfer web bundle not installed (components/Packages/surfer/web)' };
    }
    // O mesmo portao do launch-surfer: binario do bundle, e de mais ninguem.
    const gate = isAllowed(surferBin);
    if (!gate.ok) {
      return { success: false, message: `Refused to serve: ${gate.error}` };
    }
    if (!fs.existsSync(surferBin)) {
      return { success: false, message: `Surfer not found at ${surferBin}` };
    }
    if (!fs.existsSync(waveFile)) {
      return { success: false, message: `Wave file not found at ${waveFile}` };
    }

    // Recompilou com a aba aberta: o surver anterior morre antes do novo
    // nascer, espelhando o "uma janela so" do modo janela.
    await stopServer(tabId);

    try {
      const base = await ensureHttpServer();
      const port = await freePort();
      const token = crypto.randomBytes(16).toString('hex');
      const child = spawnTracked(surferBin, [
        'server',
        '--file', waveFile,
        '--port', String(port),
        '--token', token,
        '--bind-address', '127.0.0.1',
      ], {
        cwd: path.dirname(waveFile),
        detached: false,
        stdio: 'ignore',
        windowsHide: true,
      });
      const proxyId = crypto.randomBytes(8).toString('hex');
      const entrada: ServidorDaAba = { child, proxyId, docIds: [], layoutIds: [], saveId: null };
      servers.set(tabId, entrada);
      const alvo: AlvoDoProxy = { base: `http://127.0.0.1:${port}/${token}`, tabId, estadoEntregue: false };
      proxies.set(proxyId, alvo);
      // Servidor novo, onda por carregar de novo: o aviso de "chegou" vale
      // outra vez, senao recompilar deixaria a aba com o indicador preso.
      ondasServidas.delete(tabId);

      // Prazo proporcional ao dump: o parse do FST cresce com o arquivo, e 30 s
      // fixos derrubavam um servidor que ainda estava subindo num dump grande.
      let tamanho = 0;
      try { tamanho = fs.statSync(waveFile).size; } catch (_) { /* fica o piso */ }
      const up = await waitForServer(port, token, surferBootDeadlineMs(tamanho));
      if (!up.ok) {
        await stopServer(tabId);
        return { success: false, message: up.error || 'surfer server did not come up' };
      }

      const params = new URLSearchParams();
      params.set('load_url', `${base}/srv/${proxyId}`);

      // Startup: UM arquivo de comandos composto aqui e servido da memoria.
      // Ordem importa e o batch do Surfer a respeita: primeiro os decode maps
      // (load_mapping_translator_from_url, comando NOSSO no fork) para os
      // tradutores existirem, depois o layout — .sucl como comandos, .surf.ron
      // como estado via load_state_from_url (tambem nosso; como comando de
      // batch, so roda depois de a onda carregar, que e o que o rebind dos
      // itens exige). Tudo na mesma origem, entao nenhum fetch e cortado.
      const startup = [];
      if (typeof stateSavePath === 'string' && stateSavePath) {
        const saveId = crypto.randomBytes(8).toString('hex');
        saveTargets.set(saveId, { path: stateSavePath, tabId });
        entrada.saveId = saveId;
        startup.push(`state_save_url_set ${base}/savestate/${saveId}`);
      }
      for (const m of Array.isArray(mappings) ? mappings : []) {
        if (!m || typeof m.name !== 'string' || typeof m.content !== 'string') continue;
        const docId = crypto.randomBytes(8).toString('hex');
        inlineDocs.set(docId, m.content);
        entrada.docIds.push(docId);
        startup.push(`load_mapping_translator_from_url ${base}/doc/${docId}/${encodeURIComponent(m.name)}`);
      }
      if (suclFile && fs.existsSync(suclFile)) {
        const layoutId = crypto.randomBytes(8).toString('hex');
        layouts.set(layoutId, { caminho: suclFile, alvo: null });
        entrada.layoutIds.push(layoutId);
        startup.push(`run_command_file_from_url ${base}/layout/${layoutId}`);
      } else if (stateFile && fs.existsSync(stateFile)) {
        const layoutId = crypto.randomBytes(8).toString('hex');
        layouts.set(layoutId, { caminho: stateFile, alvo });
        entrada.layoutIds.push(layoutId);
        startup.push(`load_state_from_url ${base}/layout/${layoutId}`);
      }
      if (startup.length === 1) {
        params.set('startup_commands', startup[0]);
      } else if (startup.length > 1) {
        const cmdId = crypto.randomBytes(8).toString('hex');
        inlineDocs.set(cmdId, `${startup.join('\n')}\n`);
        entrada.docIds.push(cmdId);
        params.set('startup_commands', `run_command_file_from_url ${base}/doc/${cmdId}/startup.sucl`);
      }
      // O #dev desliga o service worker do bundle (o index.html do trunk so
      // registra o sw.js sem essa ancora); num servidor efemero ele so
      // envenenaria o cache.
      return { success: true, pageUrl: `${base}/web/index.html?${params.toString()}#dev` };
    } catch (e) {
      await stopServer(tabId);
      const msg = e instanceof Error ? e.message : String(e);
      log.warn('[surfer-tab] serve falhou:', msg);
      return { success: false, message: msg };
    }
  });

  /** Fecha o surver da aba. Chamado quando a aba fecha. */
  ipcMain.handle('surfer-tab:stop', async (_e, tabId) => {
    if (!tabId) return { success: false };
    await stopServer(tabId);
    return { success: true };
  });

  /** O renderer decide aba x janela sabendo se o bundle web existe. */
  ipcMain.handle('surfer-tab:available', () => hasWebBundle());
}

export { register, isSurferTabUrl };
