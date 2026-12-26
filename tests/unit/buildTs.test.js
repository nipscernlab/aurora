// tests/unit/buildTs.test.js
//
// scripts/build-ts.mts: o que da para testar sem chamar o tsc. A parte que
// chama o tsc de verdade roda em todo `npm run build:ts` do CI.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { describe, it, expect, beforeEach, afterEach } from 'vitest';

import { fontesTs, copias, copiar } from '../../scripts/build-ts.mts';

let raiz;

beforeEach(() => {
  raiz = fs.mkdtempSync(path.join(os.tmpdir(), 'build-ts-'));
});

afterEach(() => {
  fs.rmSync(raiz, { recursive: true, force: true });
});

function criar(rel) {
  const p = path.join(raiz, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, '');
}

describe('fontesTs', () => {
  it('acha os .ts de todas as pastas, relativos a base', () => {
    criar('a.ts');
    criar('ipc/b.ts');
    criar('ipc/fundo/c.ts');
    expect(fontesTs(raiz, raiz).sort()).toEqual(['a.ts', path.join('ipc', 'b.ts'), path.join('ipc', 'fundo', 'c.ts')].sort());
  });

  it('deixa de fora .d.ts e o que nao e .ts', () => {
    criar('tipos.d.ts');
    criar('vizinho.js');
    criar('dados.json');
    criar('so.ts');
    expect(fontesTs(raiz, raiz)).toEqual(['so.ts']);
  });

  it('sem base, conta a partir do main/ do repositorio', () => {
    const main = path.resolve(import.meta.dirname, '..', '..', 'main');
    const achados = fontesTs(main);
    expect(achados.length).toBeGreaterThan(0);
    expect(achados.every((f) => !path.isAbsolute(f) && f.endsWith('.ts'))).toBe(true);
  });
});

describe('copias', () => {
  it('leva cada .ts do main/ e o main.ts da raiz do cache para o repositorio', () => {
    const pares = copias(['a.ts', path.join('ipc', 'b.ts')], 'REPO', 'CACHE');
    expect(pares).toEqual([
      [path.join('CACHE', 'main', 'a.js'), path.join('REPO', 'main', 'a.js')],
      [path.join('CACHE', 'main', 'ipc', 'b.js'), path.join('REPO', 'main', 'ipc', 'b.js')],
      [path.join('CACHE', 'main.js'), path.join('REPO', 'main.js')],
    ]);
  });

  it('sem nenhum .ts no main/, ainda copia o ponto de entrada', () => {
    expect(copias([], 'R', 'C')).toEqual([[path.join('C', 'main.js'), path.join('R', 'main.js')]]);
  });

  it('por padrao usa o repositorio e o cache do tsc-main', () => {
    const repo = path.resolve(import.meta.dirname, '..', '..');
    expect(copias([])).toEqual([[path.join(repo, 'node_modules', '.cache', 'tsc-main', 'main.js'), path.join(repo, 'main.js')]]);
  });
});

describe('copiar', () => {
  it('copia todos os pares e devolve null', () => {
    criar('cache/x.js');
    fs.writeFileSync(path.join(raiz, 'cache/x.js'), 'emitido');
    const destino = path.join(raiz, 'x.js');
    expect(copiar([[path.join(raiz, 'cache/x.js'), destino]])).toBeNull();
    expect(fs.readFileSync(destino, 'utf8')).toBe('emitido');
  });

  it('para no primeiro .js que o tsc nao emitiu e o devolve', () => {
    criar('cache/depois.js');
    const falta = path.join(raiz, 'cache/falta.js');
    const depois = path.join(raiz, 'depois.js');
    expect(copiar([[falta, path.join(raiz, 'falta.js')], [path.join(raiz, 'cache/depois.js'), depois]])).toBe(falta);
    expect(fs.existsSync(depois)).toBe(false);
  });
});
