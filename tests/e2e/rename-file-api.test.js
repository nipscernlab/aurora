// tests/e2e/rename-file-api.test.js
//
// O rename_file da Aurora Intelligence, no aplicativo de verdade (#250). Ele
// copiava por cima do destino sem perguntar, e deixava o .spf e a aba aberta no
// nome antigo. Agora e o renomear da arvore: pergunta antes de substituir, e o
// .spf, a aba e o historico local acompanham.

import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { _electron as electron } from 'playwright';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

function stripElectronNodeMode(env) {
  const out = {};
  for (const [k, v] of Object.entries(env)) {
    if (k === 'ELECTRON_RUN_AS_NODE') continue;
    out[k] = v;
  }
  return out;
}

async function waitForMainWindow(app, timeoutMs = 20_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    for (const w of app.windows()) {
      const url = w.url();
      if (url.endsWith('/index.html') || url.endsWith('\\index.html')) return w;
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error('Main window (index.html) did not appear within timeout.');
}

describe('Aurora E2E — renomear pela API', () => {
  /** @type {import('playwright').ElectronApplication} */
  let app;
  /** @type {import('playwright').Page} */
  let window;
  let userDataDir;
  let projectDir;
  let spfPath;
  const P = (nome) => path.join(projectDir, nome);
  const ler = (nome) => fs.readFileSync(P(nome), 'utf8');
  const renomear = (de, para) => window.evaluate(
    ([a, b]) => window.AuroraAPI.project.renameFile(a, b), [P(de), P(para)],
  );

  beforeAll(async () => {
    userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'aurora-e2e-ud-'));
    projectDir = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), 'aurora-e2e-ren-')));
    fs.writeFileSync(P('top.v'), 'module top; endmodule\n');
    fs.writeFileSync(P('outro.v'), 'module outro; endmodule\n');
    spfPath = P(`${path.basename(projectDir)}.spf`);
    fs.writeFileSync(spfPath, JSON.stringify({
      metadata: { projectName: path.basename(projectDir), projectPath: projectDir },
      structure: {
        basePath: projectDir,
        processors: [],
        folders: [],
        topLevelFile: P('top.v'),
        testbenchFile: '',
        synthesizableFiles: [{ name: 'top.v', path: P('top.v'), isTopLevel: true }],
        testbenchFiles: [],
      },
    }, null, 2));

    app = await electron.launch({
      args: ['.', `--user-data-dir=${userDataDir}`, spfPath],
      cwd: REPO_ROOT,
      env: { ...stripElectronNodeMode(process.env), SAPHO_SKIP_SINGLE_INSTANCE: '1' },
      timeout: 30_000,
    });
    window = await waitForMainWindow(app);
    window.on('console', (msg) => { console.log(`[renderer:${msg.type()}] ${msg.text()}`); });
    window.on('pageerror', (err) => { console.log(`[renderer:pageerror] ${err.message}`); });
    await window.waitForFunction(
      () => typeof window.monaco !== 'undefined' && !!window.AuroraAPI?.project,
      null, { timeout: 45_000 },
    );
    await window.evaluate((spf) => window.electronAPI.openProject(spf).catch(() => {}), spfPath);
    await window.evaluate(() => window.projectTreeManager?.refreshTree?.());
    await window.waitForSelector('.file-item, .verilog-file-item', { timeout: 45_000 });
    await window.locator('.file-item, .verilog-file-item').filter({ hasText: 'top.v' }).first().click();
    await window.waitForSelector('.tab[data-path$="top.v"]', { timeout: 15_000 });
  }, 120_000);

  afterAll(async () => {
    await app?.close().catch(() => { /* melhor esforco */ });
    for (const d of [userDataDir, projectDir]) if (d) fs.rmSync(d, { recursive: true, force: true });
  });

  it('destino que existe: pergunta, e a recusa nao muda nada', async () => {
    const pedido = renomear('top.v', 'outro.v');
    await window.locator('.confirm-modal.show .confirm-btn[data-action="cancel"]').click({ timeout: 15_000 });
    const r = await pedido;
    expect(r.ok).toBe(false);
    expect(ler('top.v')).toContain('module top');
    expect(ler('outro.v')).toContain('module outro');
  });

  it('com o sim: substitui, e o .spf, a aba e o historico acompanham', async () => {
    const pedido = renomear('top.v', 'outro.v');
    await window.locator('.confirm-modal.show .confirm-btn[data-action="replace"]').click({ timeout: 15_000 });
    expect((await pedido).ok).toBe(true);
    expect(fs.existsSync(P('top.v'))).toBe(false);
    expect(ler('outro.v')).toContain('module top');

    const { structure } = JSON.parse(fs.readFileSync(spfPath, 'utf8'));
    // No disco, o .spf guarda o caminho relativo ao projeto.
    expect(structure.topLevelFile).toBe('outro.v');
    expect(structure.synthesizableFiles.map((f) => f.name)).toEqual(['outro.v']);

    expect(await window.locator('.tab[data-path$="top.v"]').count()).toBe(0);
    expect(await window.locator('.tab[data-path$="outro.v"]').count()).toBe(1);

    const { versoes } = await window.evaluate((p) => window.electronAPI.historicoListar(p), P('outro.v'));
    expect(versoes).toHaveLength(1);
  });
});
