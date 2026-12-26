// tests/unit/buildTs.test.js
//
// scripts/build-ts.mts: o que da para testar sem chamar o tsc. A parte que
// chama o tsc de verdade roda em todo `npm run build:ts` do CI.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { describe, it, expect, beforeEach, afterEach } from 'vitest';

import { fontesTs } from '../../scripts/build-ts.mts';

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
