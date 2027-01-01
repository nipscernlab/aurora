/**
 * main/ipc/surfer_tab: o servidor local que poe o Surfer numa aba do editor.
 *
 * O servidor HTTP e de verdade, na porta efemera que ele mesmo escolhe. O que
 * e falso e o que lancaria programa ou tocaria a instalacao: o surver (um
 * servidor HTTP deste arquivo no lugar do surfer-aurora.exe), a pasta de
 * componentes (temporaria) e o Electron.
 */

import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

// Os falsos entram por vi.mock, e nao pelo cache do require, para o teste
// carregar o surfer_tab.ts: pelo require viria o .js gerado, e a cobertura
// sairia com as linhas trocadas (ver vitest.config.mts).
const falso = vi.hoisted(() => ({
  handlers: new Map(), avisos: [], mortos: [], isAllowed: null, lancar: null, componentsPath: '',
}));
vi.mock('electron', () => ({
  ipcMain: { handle: (canal, fn) => falso.handlers.set(canal, fn) },
  BrowserWindow: {
    getAllWindows: () => [{
      isDestroyed: () => false,
      webContents: { send: (canal, carga) => falso.avisos.push({ canal, ...carga }) },
    }],
  },
}));
vi.mock('electron-log', () => ({ default: { info() {}, warn() {}, error() {}, debug() {} } }));
vi.mock('../../main/paths.js', () => ({ get componentsPath() { return falso.componentsPath; } }));
vi.mock('../../main/compile/binary_allowlist.js', () => ({ isAllowed: (...a) => falso.isAllowed(...a) }));
vi.mock('../../main/utils.js', () => ({ killProcessSilently: async (pid) => { falso.mortos.push(pid); } }));
vi.mock('../../main/process_registry.js', () => ({ spawnTracked: (...a) => falso.lancar(...a) }));

const raiz = fs.mkdtempSync(path.join(os.tmpdir(), 'aurora-surfer-tab-'));
const components = path.join(raiz, 'components');
const web = path.join(components, 'Packages', 'surfer', 'web');
const surferBin = path.join(components, 'Packages', 'surfer', 'surfer-aurora.exe');
const onda = path.join(raiz, 'onda.fst');
const layout = path.join(raiz, 'auto.surf.ron');
const PAGINA = '<html><body><canvas></canvas></body></html>';

const { handlers, avisos, mortos } = falso;
falso.componentsPath = components;
const portao = { isAllowed: vi.fn(() => ({ ok: true })) };
falso.isAllowed = portao.isAllowed;

/** O surver falso: responde o status e a onda no caminho com o token. */
const survers = [];
const lancar = vi.fn((_bin, args) => {
  const de = (nome) => args[args.indexOf(nome) + 1];
  const srv = http.createServer((q, r) => {
    if (q.url === `/${de('--token')}/get_status`) {
      r.setHeader('x-surver', '1');
      r.end(JSON.stringify({ surfer_version: '0.7.0', file_infos: [{ last_load_ok: true, reloading: false }] }));
    } else if (q.url === `/${de('--token')}`) {
      r.setHeader('x-surver', '1');
      r.end('ONDA');
    } else { r.statusCode = 404; r.end(); }
  });
  srv.listen(Number(de('--port')), '127.0.0.1');
  survers.push(srv);
  return Object.assign(new EventEmitter(), { pid: 1000 + survers.length, exitCode: null, killed: false });
});
falso.lancar = lancar;

let aba;
const serve = (extra = {}) => handlers.get('surfer-tab:serve')(null, { surferBin, waveFile: onda, tabId: 'a1', ...extra });

beforeAll(async () => {
  fs.mkdirSync(web, { recursive: true });
  fs.writeFileSync(surferBin, 'MZ');
  fs.writeFileSync(onda, 'fst');
  fs.writeFileSync(layout, '(estado: 1)');
  aba = await import('../../main/ipc/surfer_tab.js');
  aba.register();
});
beforeEach(() => { fs.writeFileSync(path.join(web, 'index.html'), PAGINA); });
afterEach(async () => {
  await handlers.get('surfer-tab:stop')(null, 'a1');
  survers.splice(0).forEach((s) => s.close());
  avisos.length = 0; mortos.length = 0; lancar.mockClear();
});
afterAll(() => { fs.rmSync(raiz, { recursive: true, force: true }); });

describe('surfer-tab:serve', () => {
  it('recusa o que nao da para servir, sem lancar nada', async () => {
    expect((await serve({ tabId: '' })).message).toMatch(/requires/);
    expect((await serve({ waveFile: path.join(raiz, 'nao-ha.fst') })).message).toMatch(/Wave file not found/);
    expect((await serve({ surferBin: path.join(raiz, 'x.exe') })).message).toMatch(/Surfer not found/);
    portao.isAllowed.mockReturnValueOnce({ ok: false, error: 'fora do lugar' });
    expect((await serve()).message).toBe('Refused to serve: fora do lugar');
    fs.rmSync(path.join(web, 'index.html'));
    expect(handlers.get('surfer-tab:available')()).toBe(false);
    expect((await serve()).message).toMatch(/web bundle not installed/);
    expect(lancar).not.toHaveBeenCalled();
  });

  it('um programa que nao nasce vira mensagem', async () => {
    lancar.mockImplementationOnce(() => { throw new Error('EACCES'); });
    expect(await serve()).toEqual({ success: false, message: 'EACCES' });
  });

  it('serve a onda e o layout na mesma origem, e fechar a aba os revoga', async () => {
    const { success, pageUrl } = await serve({ stateFile: layout });
    expect(success).toBe(true);
    expect(aba.isSurferTabUrl(pageUrl)).toBe(true);
    expect(aba.isSurferTabUrl('https://exemplo.org/')).toBe(false);

    const url = new URL(pageUrl);
    const daOnda = await fetch(url.searchParams.get('load_url'));
    expect(daOnda.headers.get('x-surver')).toBe('1');
    expect(await daOnda.text()).toBe('ONDA');
    await vi.waitFor(() => expect(avisos).toContainEqual({ canal: 'surfer-tab:wave-served', tabId: 'a1' }));

    const comando = url.searchParams.get('startup_commands');
    const doLayout = comando.replace('load_state_from_url ', '');
    expect(await (await fetch(doLayout)).text()).toBe('(estado: 1)');

    await handlers.get('surfer-tab:stop')(null, 'a1');
    expect(mortos).toHaveLength(1);
    expect((await fetch(doLayout)).status).toBe(404);
    expect((await fetch(url.searchParams.get('load_url'))).status).toBe(404);
  });

  it('com tradutores, os comandos vao num arquivo so, e o layout por ultimo', async () => {
    const destino = path.join(raiz, 'salvo.surf.ron');
    const { pageUrl } = await serve({
      stateFile: layout, stateSavePath: destino, mappings: [{ name: 'trad um', content: '0 a' }, { name: 1 }],
    });
    const arquivo = new URL(pageUrl).searchParams.get('startup_commands').replace('run_command_file_from_url ', '');
    const linhas = (await (await fetch(arquivo)).text()).trim().split('\n');
    expect(linhas.map((l) => l.split(' ')[0])).toEqual([
      'state_save_url_set', 'load_mapping_translator_from_url', 'load_state_from_url',
    ]);
    const salvar = linhas[0].split(' ')[1];
    expect((await fetch(salvar, { method: 'POST', body: '(novo: 2)' })).status).toBe(200);
    expect(fs.readFileSync(destino, 'utf8')).toBe('(novo: 2)');
    expect(avisos).toContainEqual({ canal: 'surfer-tab:state-saved', tabId: 'a1', path: destino });
  });

  it('um endereco que nao se decodifica, ou fora do pacote, e recusado', async () => {
    const { origin } = new URL((await serve()).pageUrl);
    expect((await fetch(`${origin}/web/%E0%A4%A`)).status).toBe(400);
    expect((await fetch(`${origin}/web/..%2F..%2Fsegredo`)).status).toBe(403);
    expect((await fetch(`${origin}/web/nao-ha.js`)).status).toBe(404);
    expect((await fetch(`${origin}/outra`)).status).toBe(404);
  });
});

// #424: o Surfer so desenha quando algo pede, e o comando que carrega o layout
// nao pede. A pagina que servimos pede por ele quando o layout chega.
describe('o redesenho quando o layout chega', () => {
  /** Roda o script da pagina com um navegador minimo e devolve o observador. */
  function rodar(html, janelaDaPagina) {
    const codigo = html.split('<script>')[1].split('</script>')[0];
    let aoChegar;
    let opcoes;
    class PerformanceObserver {
      constructor(fn) { aoChegar = fn; }
      observe(o) { opcoes = o; }
    }
    vm.runInNewContext(codigo, { PerformanceObserver, URL, setTimeout: (fn) => fn(), window: janelaDaPagina });
    return { opcoes, chegou: (...nomes) => aoChegar({ getEntries: () => nomes.map((name) => ({ name })) }) };
  }

  it('a pagina servida pede um desenho para o layout, e para mais nada', async () => {
    const { origin } = new URL((await serve()).pageUrl);
    const html = await (await fetch(`${origin}/web/index.html`)).text();
    expect(html).toMatch(/<\/script>\n<\/body><\/html>$/);
    const pagina = { id_of_name: vi.fn() };
    const { opcoes, chegou } = rodar(html, pagina);
    // buffered: um layout que chegou antes de o script rodar tambem conta.
    expect(opcoes).toEqual({ type: 'resource', buffered: true });
    chegou(`${origin}/srv/ab/get_status`, `${origin}/doc/1/startup.sucl`);
    expect(pagina.id_of_name).not.toHaveBeenCalled();
    chegou(`${origin}/layout/ab12`);
    expect(pagina.id_of_name).toHaveBeenCalledWith('');
  });

  it('nao quebra se o Surfer ainda nao subiu, nem numa pagina sem </body>', () => {
    const html = aba.comRedesenho('<canvas></canvas>');
    expect(html.startsWith('<canvas></canvas><script>')).toBe(true);
    expect(() => rodar(html, {}).chegou('http://127.0.0.1:1/layout/a')).not.toThrow();
  });

  it('os outros arquivos do pacote saem como estao no disco', async () => {
    fs.writeFileSync(path.join(web, 'surfer.js'), 'export {};</body>');
    const { origin } = new URL((await serve()).pageUrl);
    expect(await (await fetch(`${origin}/web/surfer.js`)).text()).toBe('export {};</body>');
  });
});

// A segunda metade do #424: carregar um estado faz o cliente esquecer qual
// arquivo do servidor esta aberto, e uma resposta de situacao que chegasse
// depois o fazia abrir a onda de novo, sem o layout.
describe('a situacao do servidor depois do layout', () => {
  const partes = async (extra) => {
    const url = new URL((await serve(extra)).pageUrl);
    const onde = url.searchParams.get('load_url');
    return {
      abrir: () => fetch(onde).then((r) => r.text()),
      situacao: async () => {
        const r = await fetch(`${onde}/get_status`);
        // O cliente so aceita a resposta com os cabecalhos do surver.
        expect(r.headers.get('x-surver')).toBe('1');
        return r.json();
      },
      layout: () => fetch(url.searchParams.get('startup_commands').split(' ')[1]).then((r) => r.text()),
    };
  };

  it('sai sem arquivos depois do estado, e volta a sair com eles se a pagina recomeca', async () => {
    const { abrir, situacao, layout: pedirLayout } = await partes({ stateFile: layout });
    await abrir();
    expect((await situacao()).file_infos).toHaveLength(1);
    await pedirLayout();
    expect(await situacao()).toEqual({ surfer_version: '0.7.0', file_infos: [] });
    await abrir();
    expect((await situacao()).file_infos).toHaveLength(1);
  });

  it('um layout de comandos (.sucl) nao troca o estado, e nada muda', async () => {
    const sucl = path.join(raiz, 'meu.sucl');
    fs.writeFileSync(sucl, 'zoom_fit');
    const { situacao, layout: pedirLayout } = await partes({ suclFile: sucl });
    expect(await pedirLayout()).toBe('zoom_fit');
    expect((await situacao()).file_infos).toHaveLength(1);
  });

  it('uma resposta que nao e JSON passa como veio', () => {
    expect(aba.semArquivos('surver caiu')).toBe('surver caiu');
  });
});
