// tests/e2e/componentes-cartao.test.js
//
// No cartao de um componente, o selo de estado nao pode cobrir o tamanho.
//
// "Necessário para compilar" e o selo mais comprido, e aparece justamente ao
// lado de "download de 272 MB", o tamanho mais comprido: na coluna de 64px o
// tamanho passava para a esquerda e o selo o cobria (#426). So medindo na
// janela de verdade se ve isso. A janela estreita e a menor que a AURORA aceita.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { _electron as electron } from 'playwright';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

describe('E2E — os cartoes de Componentes', () => {
  /** @type {import('playwright').ElectronApplication} */
  let app;
  /** @type {import('playwright').Page} */
  let page;
  let userDataDir;

  beforeAll(async () => {
    userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'aurora-e2e-comp-'));
    const { ELECTRON_RUN_AS_NODE: _fora, ...env } = process.env;
    app = await electron.launch({
      args: ['.', `--user-data-dir=${userDataDir}`],
      cwd: REPO_ROOT,
      env: { ...env, SAPHO_SKIP_SINGLE_INSTANCE: '1' },
      timeout: 30_000,
    });
    // Nada instalado, em qualquer maquina: e o estado com os textos compridos.
    await app.evaluate(({ ipcMain }) => {
      const original = ipcMain._invokeHandlers.get('componentes:listar');
      ipcMain.removeHandler('componentes:listar');
      ipcMain.handle('componentes:listar', async (...a) => {
        const r = await original(...a);
        return { ...r, componentes: r.componentes.map((c) => ({ ...c, instalado: false, estado: 'ausente' })) };
      });
    });
    const limite = Date.now() + 25_000;
    while (!page && Date.now() < limite) {
      page = app.windows().find((w) => w.url().includes('index.html'));
      if (!page) await new Promise((r) => setTimeout(r, 100));
    }
    if (!page) throw new Error('a janela principal nao apareceu');
    await page.waitForFunction(() => typeof window.auroraAbrirConfiguracoes === 'function' && window.t, null, { timeout: 20_000 });
  }, 60_000);

  afterAll(async () => {
    try { await app?.close(); } catch (_) { /* ja morreu */ }
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (_) { /* ignore */ }
  });

  it.each([['pt', 1000], ['pt', 720], ['en', 1000], ['en', 720]])('%s, janela de %i px: o tamanho cabe inteiro e o selo nao o toca', async (lingua, largura) => {
    // A janela nasce maximizada, e sair disso leva um instante: um tamanho dado
    // antes se perde. Repete ate a pagina ter a largura pedida.
    await expect.poll(async () => {
      await app.evaluate(({ BrowserWindow }, l) => {
        const w = BrowserWindow.getAllWindows().find((x) => x.webContents.getURL().includes('index.html'));
        w.unmaximize();
        w.setSize(l, 700);
      }, largura);
      return Math.abs(await page.evaluate(() => window.innerWidth) - largura);
    }, { timeout: 10_000 }).toBeLessThan(20);
    await page.evaluate(async (l) => { await window.setLocale?.(l); window.auroraAbrirConfiguracoes('componentes'); }, lingua);
    const esperado = lingua === 'pt' ? 'Necessário para compilar' : 'Needed to compile';
    await page.waitForFunction((texto) => [...document.querySelectorAll('.componente[data-chave="msys"] .componente-selo')]
      .some((s) => s.textContent === texto && s.getBoundingClientRect().width > 0), esperado, { timeout: 10_000 });

    const cartoes = await page.evaluate(() => [...document.querySelectorAll('.componente')].map((c) => {
      const caixa = (seletor) => {
        const texto = document.createRange();
        texto.selectNodeContents(c.querySelector(seletor));
        return texto.getBoundingClientRect();
      };
      const [nome, selo, tamanho] = [caixa('.componente-nome'), c.querySelector('.componente-selo').getBoundingClientRect(), caixa('.componente-tamanho')];
      const tocam = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      const acoes = [...c.querySelectorAll('.componente-acao > *')].map((e) => e.getBoundingClientRect());
      return {
        chave: c.dataset.chave,
        coberto: tocam(selo, tamanho) || tocam(nome, selo) || tocam(nome, tamanho)
          || acoes.some((a) => tocam(a, selo) || tocam(a, tamanho)),
        fora: Math.max(selo.right, tamanho.right) > c.getBoundingClientRect().right,
        selo: Math.round(selo.left),
      };
    }));
    expect(cartoes.length).toBeGreaterThan(5);
    expect(cartoes.filter((c) => c.coberto), 'um por cima do outro').toEqual([]);
    expect(cartoes.filter((c) => c.fora), 'texto saindo do cartao').toEqual([]);
    // Os selos comecam todos na mesma vertical.
    expect(new Set(cartoes.map((c) => c.selo)).size).toBe(1);
  }, 30_000);
});
