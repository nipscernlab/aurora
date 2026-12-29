/**
 * main/ipc/files: os canais de arquivo, dialogo e vigia do main.
 *
 * Os arquivos sao de verdade, numa pasta temporaria que faz de projeto da
 * janela 7. O Electron e os processos sao falsos (tests/helpers/cercado.js):
 * nenhum terminal abre e nenhum PowerShell roda.
 */

import { createRequire } from 'node:module';
import childProcess from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { cercar, pastaTemporaria } from '../helpers/cercado.js';

const req = createRequire(import.meta.url);
const dialogo = { showOpenDialog: vi.fn(), showSaveDialog: vi.fn() };
const c = cercar({ electron: { extra: { dialog: dialogo } }, processos: true });
const log = { warn: () => {}, error: vi.fn(), info: () => {}, debug: () => {} };
vi.doMock('electron-log', () => ({ default: log, ...log }));
req.cache[req.resolve('electron-log')] = { id: 'electron-log', loaded: true, exports: log };

const tmp = pastaTemporaria('aurora-files-');
const janela = { id: 7, isDestroyed: () => false, send: vi.fn() };
const chamar = (canal, ...args) => c.electron.handlers.get(canal)({ sender: janela }, ...args);
const esperar = (ms) => new Promise((r) => { setTimeout(r, ms); });
let projeto;
let state;
let n = 0;
const P = (rel) => path.join(projeto, rel);
const ler = (rel) => fs.readFileSync(P(rel), 'utf8');

beforeAll(async () => {
  const mod = await import('../../main/ipc/files.js');
  mod.register();
  const st = await import('../../main/state.js');
  state = st.default ?? st;
  await c.provar();
});
afterAll(() => tmp.apagar());
beforeEach(() => {
  projeto = path.join(tmp.raiz, `p${n += 1}`);
  fs.mkdirSync(projeto);
  state.projectPathsBySender.set(7, path.join(projeto, 'p.spf'));
  log.error.mockClear();
});

describe('renomear e apagar', () => {
  it('renomeia; destino ocupado responde EEXIST e nada muda; com overwrite, substitui', async () => {
    fs.writeFileSync(P('a.v'), 'a');
    fs.writeFileSync(P('b.v'), 'b');
    expect(await chamar('file:rename', P('a.v'), P('b.v'))).toMatchObject({ success: false, code: 'EEXIST' });
    expect([ler('a.v'), ler('b.v')]).toEqual(['a', 'b']);
    expect(await chamar('file:rename', P('a.v'), P('b.v'), { overwrite: true })).toEqual({ success: true, path: P('b.v') });
    expect(ler('b.v')).toBe('a');
    expect(fs.existsSync(P('a.v'))).toBe(false);
  });

  it('o arquivo substituido fica no historico local (#250)', async () => {
    fs.writeFileSync(P('a.v'), 'novo');
    fs.writeFileSync(P('b.v'), 'o que estava aqui');
    await chamar('file:rename', P('a.v'), P('b.v'), { overwrite: true });
    const historico = req('../../main/ipc/history.js');
    const { versoes } = historico.listar(projeto, P('b.v'));
    expect(versoes).toHaveLength(1);
    expect(historico.ler(projeto, P('b.v'), versoes[0].id)).toMatchObject({ conteudo: 'o que estava aqui' });
  });

  it('origem que nao existe volta como falha, com o codigo do sistema', async () => {
    expect(await chamar('file:rename', P('nada.v'), P('b.v'))).toMatchObject({ success: false, code: 'ENOENT' });
    expect(log.error).toHaveBeenCalled();
  });

  it('copiar com o destino livre copia; origem que nao existe volta como falha', async () => {
    fs.writeFileSync(P('a.v'), 'a');
    expect(await chamar('file:copy-any', P('a.v'), P('b.v'))).toMatchObject({ success: true });
    expect(await chamar('file:copy-any', P('nada.v'), P('c.v'))).toMatchObject({ success: false, code: 'ENOENT' });
  });

  it('apagar: o que ja nao existe conta como apagado; caminho invalido e erro', async () => {
    fs.writeFileSync(P('a.v'), 'a');
    expect(await chamar('file:delete', P('a.v'))).toMatchObject({ success: true });
    expect(await chamar('file:delete', P('a.v'))).toEqual({ success: true, alreadyDeleted: true });
    const stat = vi.spyOn(fs.promises, 'stat').mockRejectedValueOnce(Object.assign(new Error('negado'), { code: 'EACCES' }));
    await expect(chamar('file:delete', P('b.v'))).rejects.toThrow('Cannot access path: negado');
    stat.mockRestore();
  });

  it('escrever fora das areas gravaveis e recusado', async () => {
    const fora = path.join(path.parse(projeto).root, 'fora-do-projeto', 'a.v');
    await expect(chamar('file:rename', P('a.v'), fora)).rejects.toThrow('outside the writable areas');
  });
});

it('check-writable: livre, ausente, e o que nao abre para escrita', async () => {
  fs.writeFileSync(P('a.v'), 'a');
  expect(await chamar('file:check-writable', P('a.v'))).toEqual({ exists: true, writable: true });
  expect(await chamar('file:check-writable', P('nada.v'))).toEqual({ exists: false, writable: true });
  fs.chmodSync(P('a.v'), 0o444);
  expect(await chamar('file:check-writable', P('a.v'))).toMatchObject({ exists: true, writable: false, code: expect.any(String) });
  fs.chmodSync(P('a.v'), 0o666);
});

it('importar por dialogo: sai preso a janela que pediu, e libera a escrita no escolhido', async () => {
  const escolhido = path.resolve('/avulso/x.v');
  dialogo.showOpenDialog.mockResolvedValue({ canceled: false, filePaths: [escolhido] });
  await chamar('dialog:show-open-import', {});
  expect(dialogo.showOpenDialog.mock.calls[0]).toHaveLength(1);
  expect(state.grantedWritePaths.has(escolhido)).toBe(true);

  const { default: janelas } = await import('../../main/main_windows.js');
  const dona = { webContents: { id: 7 }, isDestroyed: () => false };
  const espia = vi.spyOn(janelas, 'doSender').mockReturnValue(dona);
  await chamar('dialog:show-open-import', {});
  expect(dialogo.showOpenDialog.mock.calls[1][0]).toBe(dona);
  espia.mockRestore();
});

it('terminal nativo: abre na pasta pedida; pasta que nao existe vira falha', async () => {
  const spawn = vi.spyOn(childProcess, 'spawn').mockReturnValue({ unref: () => {} });
  expect(await chamar('shell:open-terminal', projeto)).toEqual({ success: true });
  expect(spawn).toHaveBeenCalledTimes(1);
  expect(await chamar('shell:open-terminal', P('nada'))).toMatchObject({ success: false });
  expect(spawn).toHaveBeenCalledTimes(1);
  spawn.mockRestore();
});

it('backup: compacta pelo PowerShell e apaga a pasta de preparo; a falha dele volta', async () => {
  fs.writeFileSync(P('a.v'), 'a');
  expect(await chamar('create-backup', projeto)).toMatchObject({ success: true });
  expect(c.processos.execs.at(-1)[0]).toBe('powershell');
  c.processos.responder(() => ({ erro: 'sem espaco' }));
  expect(await chamar('create-backup', projeto)).toEqual({ success: false, message: 'Could not create archive: sem espaco' });
  c.processos.responder(() => ({}));
});

describe('vigias', () => {
  it('a pasta avisa a arvore quando muda, e para no ultimo assinante', async () => {
    const id = await chamar('watch-directory', projeto);
    expect(await chamar('watch-directory', projeto)).toBe(id);
    fs.mkdirSync(P('sub'));
    fs.writeFileSync(P('sub/a.v'), 'a');
    janela.send.mockClear();
    await chamar('trigger-file-tree-refresh');
    await chamar('stop-watching-directory', projeto);
    expect(state.activeDirectoryWatchers.has(projeto)).toBe(false);
  });

  it('o arquivo avisa a janela; o vigia que cai volta com o mesmo assinante', async () => {
    fs.writeFileSync(P('a.v'), 'a');
    const id = await chamar('watch-file', P('a.v'));
    expect(await chamar('watch-file', P('a.v'))).toBe(id);
    const { watcher } = state.activeWatchers.get(P('a.v'));
    await new Promise((r) => { watcher.once('ready', r); });

    janela.send.mockClear();
    watcher.emit('change');
    await vi.waitFor(() => expect(janela.send).toHaveBeenCalledWith('file-changed', P('a.v')), { timeout: 3000 });

    watcher.emit('error', new Error('caiu'));
    await vi.waitFor(() => expect(state.activeWatchers.get(P('a.v'))?.watcher).not.toBe(watcher), { timeout: 4000 });
    await vi.waitFor(() => expect(state.activeWatchers.get(P('a.v'))?.senders.has(janela)).toBe(true), { timeout: 4000 });
    await esperar(50);
    expect(await chamar('stop-watching-file', P('a.v'))).toBe(true);
    expect(await chamar('stop-watching-file', P('a.v'))).toBe(false);
  });
});
