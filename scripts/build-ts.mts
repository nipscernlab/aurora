// build-ts.mts: `npm run build:ts`. Emite o .js de cada .ts do repositorio.
//
// Sao dois tsc porque sao dois mundos:
//
//   1. tsconfig.build.json: o renderer (js/). ESM, emitido no lugar, ao lado
//      de cada .ts, porque o index.html e o Vite carregam o .js por caminho.
//
//   2. tsconfig.main.json: o processo principal (main.ts e main/). CommonJS, emitido
//      em node_modules/.cache/tsc-main, porque o tsc precisa ler os .js
//      vizinhos (allowJs) e se recusa a gravar um .js por cima do proprio
//      input (TS5055). Daqui se copia de volta para main/ so o .js que veio
//      de um .ts; os .js transpilados dos vizinhos ficam no cache e nunca
//      tocam o repositorio. O main.ts da raiz, ponto de entrada do Electron
//      (o "main" do package.json aponta para o main.js emitido), vai junto.
//
// Os .js emitidos estao no .gitignore e scripts/check-no-generated-js.js
// impede que entrem no git. Um .ts novo no main/ pede a linha dele la.
//
// Uso:  node scripts/build-ts.mts

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const REPO = path.resolve(import.meta.dirname, '..');
const TSC = path.join(REPO, 'node_modules', 'typescript', 'bin', 'tsc');
const MAIN_DIR = path.join(REPO, 'main');
const CACHE = path.join(REPO, 'node_modules', '.cache', 'tsc-main');

/* v8 ignore start */ // chama o tsc de verdade: quem o executa e o npm run build:ts, que todo job do CI roda
function tsc(config: string): void {
  const r = spawnSync(process.execPath, [TSC, '-p', config], { cwd: REPO, stdio: 'inherit' });
  if (r.status !== 0) {
    console.error(`[build-ts] tsc -p ${config} falhou (codigo ${r.status})`);
    process.exit(r.status || 1);
  }
}
/* v8 ignore stop */

/** Todos os .ts sob `dir` (sem os .d.ts, que nao emitem nada), relativos a `base` (o main/). */
export function fontesTs(dir: string, base: string = MAIN_DIR): string[] {
  const achados: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) achados.push(...fontesTs(p, base));
    else if (e.name.endsWith('.ts') && !e.name.endsWith('.d.ts')) achados.push(path.relative(base, p));
  }
  return achados;
}

/**
 * De onde o tsc emitiu (no cache) para onde vai cada .js no repositorio: o de
 * cada .ts de `fontes` (relativos a main/) e o do main.ts da raiz.
 */
export function copias(fontes: string[], repo: string = REPO, cache: string = CACHE): Array<[string, string]> {
  const pares: Array<[string, string]> = fontes.map((rel) => {
    const js = rel.slice(0, -3) + '.js';
    return [path.join(cache, 'main', js), path.join(repo, 'main', js)];
  });
  pares.push([path.join(cache, 'main.js'), path.join(repo, 'main.js')]);
  return pares;
}

/** Copia cada par; o primeiro .js que o tsc nao emitiu interrompe e e devolvido. */
export function copiar(pares: Array<[string, string]>): string | null {
  for (const [origem, destino] of pares) {
    if (!fs.existsSync(origem)) return origem;
    fs.copyFileSync(origem, destino);
  }
  return null;
}

/* v8 ignore start */ // depende do tsc acima; coberto pelo npm run build:ts de cada job do CI
function main(): void {
  tsc('tsconfig.build.json');

  // O main.ts da raiz sempre existe, entao o tsconfig.main.json nunca fica sem inputs.
  const fontes = fontesTs(MAIN_DIR);
  tsc('tsconfig.main.json');
  const faltou = copiar(copias(fontes));
  if (faltou) {
    console.error(`[build-ts] o tsc nao emitiu ${path.relative(CACHE, faltou)} em ${CACHE}`);
    process.exit(1);
  }
  console.log(`[build-ts] main.ts e main/: ${fontes.length + 1} .ts emitido(s) como CommonJS`);
}

// a cola da linha de comando
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main();
/* v8 ignore stop */
