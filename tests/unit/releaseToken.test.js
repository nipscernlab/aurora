/**
 * Com que credencial o release.yml escreve no canal de distribuicao.
 *
 * O instalador sai no nipscernlab/sapho com um token do App da organizacao,
 * e nao mais com um token pessoal (#277). O que este teste segura: o token vale
 * so para o sapho e so para o conteudo; o que publica e pedido depois da
 * assinatura, que pode esperar uma hora, o tempo que o token dura; e nenhum
 * passo volta a ler o token pessoal.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';

const ARQUIVO = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)), '..', '..', '.github', 'workflows', 'release.yml',
);
const fonte = fs.readFileSync(ARQUIVO, 'utf8');
const wf = parse(fonte);
const TOKEN_DO_APP = '${{ steps.app-token.outputs.token }}';

const posicao = (passos, nome) => passos.findIndex((p) => p.name === nome);

describe('credencial do release.yml', () => {
  it('nenhum passo le o token pessoal', () => {
    expect(fonte).not.toContain('SAPHO_RELEASE_TOKEN');
  });

  it.each(['preflight', 'release'])('o job %s pede um token so para escrever no sapho', (job) => {
    const pedido = wf.jobs[job].steps.find((p) => p.id === 'app-token');
    expect(pedido.uses).toMatch(/^actions\/create-github-app-token@[0-9a-f]{40}$/);
    expect(pedido.with).toEqual({
      'app-id': '${{ vars.RELEASE_APP_ID }}',
      'private-key': '${{ secrets.RELEASE_APP_PRIVATE_KEY }}',
      owner: 'nipscernlab',
      repositories: 'sapho',
      'permission-contents': 'write',
    });
  });

  it('o token que publica e pedido depois da assinatura e logo antes do publish', () => {
    const { steps } = wf.jobs.release;
    const assinatura = posicao(steps, 'Sign with SignPath');
    const pedido = steps.findIndex((p) => p.id === 'app-token');
    expect(assinatura).toBeGreaterThan(-1);
    expect(pedido).toBeGreaterThan(assinatura);
    expect(posicao(steps, 'Publish to the distribution channel')).toBe(pedido + 1);
    expect(steps[pedido].if).toBe(steps[pedido + 1].if);
  });

  it('todo passo que fala com o sapho usa o token do App', () => {
    const passos = [...wf.jobs.preflight.steps, ...wf.jobs.release.steps];
    const comToken = passos.filter((p) => p.env?.GH_TOKEN !== undefined);
    expect(comToken.map((p) => p.name)).toEqual([
      'Verify publish access to the distribution repo',
      'Publish to the distribution channel',
      'Verify the published update feed',
      'Mirror release notes to the distribution channel',
    ]);
    for (const p of comToken) expect(p.env.GH_TOKEN).toBe(TOKEN_DO_APP);
  });

  it('as notas saem deste repositorio com o token do proprio job', () => {
    const { steps } = wf.jobs.release;
    const notas = steps[posicao(steps, 'Mirror release notes to the distribution channel')];
    expect(notas.env.SOURCE_TOKEN).toBe('${{ github.token }}');
  });
});
