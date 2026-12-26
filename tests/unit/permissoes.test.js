// tests/unit/permissoes.test.js
//
// main/permissoes.ts: que permissao de pagina a sessao concede. O defeito que
// trouxe este teste: a negativa geral de 03/09/2026 levou junto o
// `clipboard-read`, e o colar do Shell (Ctrl+V e botao direito) parou de
// funcionar sem erro visivel. A leitura volta, mas so para as paginas da IDE.

import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { describe, it, expect, vi, beforeEach } from 'vitest';

const log = { info: vi.fn(), warn() {}, error() {}, debug() {} };
vi.mock('electron-log', () => ({ default: log, ...log }));

const { ehDaIde, permitida, instalar } = await import('../../main/permissoes.js');

const RAIZ = path.resolve('C:/Programas/AURORA/resources/app.asar');
const INDEX = pathToFileURL(path.join(RAIZ, 'dist', 'index.html')).href;
const PRISM = pathToFileURL(path.join(RAIZ, 'dist', 'html', 'prism', 'prism.html')).href;
const FORA = pathToFileURL(path.resolve('C:/Users/alguem/Documents/pagina.html')).href;
const VIZINHA = pathToFileURL(path.resolve('C:/Programas/AURORA/resources/app.asar.bak/x.html')).href;
const EMPACOTADO = { raizDoApp: RAIZ };
const DEV = { raizDoApp: RAIZ, urlDev: 'http://localhost:5273/index.html' };

describe('ehDaIde', () => {
  it('aceita as paginas do app por file://', () => {
    expect(ehDaIde(INDEX, EMPACOTADO)).toBe(true);
    expect(ehDaIde(PRISM, EMPACOTADO)).toBe(true);
  });

  it('recusa file:// fora da pasta do app, inclusive a pasta vizinha de nome parecido', () => {
    expect(ehDaIde(FORA, EMPACOTADO)).toBe(false);
    expect(ehDaIde(VIZINHA, EMPACOTADO)).toBe(false);
    expect(ehDaIde(pathToFileURL(RAIZ).href, EMPACOTADO)).toBe(false);
  });

  it('aceita o servidor do Vite so quando ele foi informado', () => {
    expect(ehDaIde('http://localhost:5273/html/prism/prism.html', DEV)).toBe(true);
    expect(ehDaIde('http://localhost:5273/index.html', EMPACOTADO)).toBe(false);
    expect(ehDaIde('http://localhost:9999/index.html', DEV)).toBe(false);
  });

  it('recusa o preview, a aba do Surfer, a web e o que nao e URL', () => {
    expect(ehDaIde('aurora-preview://doc/index.html', DEV)).toBe(false);
    expect(ehDaIde('http://127.0.0.1:43210/', DEV)).toBe(false);
    expect(ehDaIde('https://example.com/', DEV)).toBe(false);
    expect(ehDaIde('', DEV)).toBe(false);
    expect(ehDaIde(undefined, DEV)).toBe(false);
    expect(ehDaIde('nao e url', DEV)).toBe(false);
  });

  it('recusa file:// de outra maquina e urlDev malformada', () => {
    expect(ehDaIde('file://servidor/compartilhado/x.html', EMPACOTADO)).toBe(false);
    // barra codificada: o fileURLToPath recusa, e a recusa vira "nao e da IDE"
    expect(ehDaIde(`${pathToFileURL(RAIZ).href}/dist%2Findex.html`, EMPACOTADO)).toBe(false);
    expect(ehDaIde('http://localhost:5273/', { raizDoApp: RAIZ, urlDev: 'lixo' })).toBe(false);
  });
});

describe('permitida', () => {
  it('a escrita saneada no clipboard passa para qualquer pagina', () => {
    expect(permitida('clipboard-sanitized-write', { requestingUrl: 'aurora-preview://x' }, EMPACOTADO)).toBe(true);
    expect(permitida('clipboard-sanitized-write', undefined, EMPACOTADO)).toBe(true);
  });

  it('a leitura do clipboard passa para o frame principal da IDE', () => {
    expect(permitida('clipboard-read', { requestingUrl: INDEX, isMainFrame: true }, EMPACOTADO)).toBe(true);
    expect(permitida('clipboard-read', { requestingUrl: INDEX }, EMPACOTADO)).toBe(true);
  });

  it('a leitura do clipboard nao passa para subframe, pagina de fora ou pedido sem URL', () => {
    expect(permitida('clipboard-read', { requestingUrl: INDEX, isMainFrame: false }, EMPACOTADO)).toBe(false);
    expect(permitida('clipboard-read', { requestingUrl: 'aurora-preview://x', isMainFrame: true }, EMPACOTADO)).toBe(false);
    expect(permitida('clipboard-read', {}, EMPACOTADO)).toBe(false);
    expect(permitida('clipboard-read', undefined, EMPACOTADO)).toBe(false);
  });

  it('o resto continua negado, ate para a IDE', () => {
    for (const p of ['media', 'geolocation', 'notifications', 'hid', 'display-capture', 'unknown']) {
      expect(permitida(p, { requestingUrl: INDEX, isMainFrame: true }, EMPACOTADO), p).toBe(false);
    }
  });
});

describe('instalar', () => {
  let pedido;
  let consulta;
  const sessao = {
    setPermissionRequestHandler: (h) => { pedido = h; },
    setPermissionCheckHandler: (h) => { consulta = h; },
  };
  const janelaDaIde = { getURL: () => INDEX };

  beforeEach(() => {
    log.info.mockClear();
    instalar(sessao, EMPACOTADO);
  });

  it('o pedido de leitura da IDE e concedido, sem log', () => {
    const cb = vi.fn();
    pedido(janelaDaIde, 'clipboard-read', cb, { requestingUrl: INDEX, isMainFrame: true });
    expect(cb).toHaveBeenCalledWith(true);
    expect(log.info).not.toHaveBeenCalled();
  });

  it('o pedido do preview e negado mesmo dentro da janela da IDE, e vai para o log', () => {
    const cb = vi.fn();
    pedido(janelaDaIde, 'clipboard-read', cb, { requestingUrl: 'aurora-preview://x', isMainFrame: false });
    expect(cb).toHaveBeenCalledWith(false);
    expect(log.info).toHaveBeenCalledWith('[perm] negado: clipboard-read pedido por aurora-preview://x');
  });

  it('sem URL do frame, o log cita a janela, e sem nenhuma, um ponto de interrogacao', () => {
    pedido(janelaDaIde, 'media', vi.fn(), undefined);
    expect(log.info).toHaveBeenLastCalledWith(`[perm] negado: media pedido por ${INDEX}`);
    pedido(undefined, 'media', vi.fn(), undefined);
    expect(log.info).toHaveBeenLastCalledWith('[perm] negado: media pedido por ?');
  });

  it('a consulta segue a mesma regra, pela URL do frame e nao pela da janela', () => {
    expect(consulta(janelaDaIde, 'clipboard-read', 'file:///', { requestingUrl: INDEX, isMainFrame: true })).toBe(true);
    expect(consulta(janelaDaIde, 'clipboard-read', 'null', { isMainFrame: false })).toBe(false);
    expect(consulta(janelaDaIde, 'media', 'file:///', { requestingUrl: INDEX, isMainFrame: true })).toBe(false);
  });
});
