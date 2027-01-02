/**
 * O aviso de componente em falta (main/components/notify.ts) e a janela que o
 * recebe. Ele ia para todas as janelas abertas: dispensado numa, continuava na
 * outra, mesmo com o componente ja instalado.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

let acompanharJanela;
let anunciarAusencia;

function janela() {
  const ouvintes = {};
  const j = {
    destruida: false,
    enviados: [],
    on(ev, fn) { ouvintes[ev] = fn; },
    isDestroyed: () => j.destruida,
    webContents: { send: (canal, dados) => j.enviados.push([canal, dados]) },
    focar: () => ouvintes.focus(),
    fechar: () => { j.destruida = true; ouvintes.closed(); },
  };
  acompanharJanela(j);
  return j;
}

beforeEach(async () => {
  vi.useFakeTimers();
  vi.resetModules();
  ({ acompanharJanela, anunciarAusencia } = await import('../../main/components/notify.ts'));
});
afterEach(() => { vi.useRealTimers(); });

const AVISO = [['componentes:ausente', { chave: 'gtkwave', mensagem: 'falta' }]];

describe('o aviso de componente em falta', () => {
  it('vai so para a ultima janela criada', () => {
    const a = janela();
    const b = janela();
    anunciarAusencia('gtkwave', 'falta');
    expect(a.enviados).toEqual([]);
    expect(b.enviados).toEqual(AVISO);
  });

  it('segue a janela em que a pessoa mexeu por ultimo', () => {
    const a = janela();
    const b = janela();
    a.focar();
    anunciarAusencia('gtkwave', 'falta');
    expect(a.enviados).toEqual(AVISO);
    expect(b.enviados).toEqual([]);
  });

  it('fechada a ultima usada, vai para a que sobrou', () => {
    const a = janela();
    const b = janela();
    b.fechar();
    anunciarAusencia('gtkwave', 'falta');
    expect(a.enviados).toEqual(AVISO);
    expect(b.enviados).toEqual([]);
  });

  it('janela destruida que ainda nao avisou que fechou e pulada', () => {
    const a = janela();
    const b = janela();
    b.destruida = true;
    anunciarAusencia('gtkwave', 'falta');
    expect(a.enviados).toEqual(AVISO);
    expect(b.enviados).toEqual([]);
  });

  it('nao se repete em 30 s na mesma janela, mas outro componente avisa', () => {
    const a = janela();
    anunciarAusencia('gtkwave', 'falta');
    vi.advanceTimersByTime(29_999);
    anunciarAusencia('gtkwave', 'falta');
    expect(a.enviados).toHaveLength(1);
    anunciarAusencia('msys', 'outro');
    expect(a.enviados).toHaveLength(2);
    vi.advanceTimersByTime(1);
    anunciarAusencia('gtkwave', 'falta');
    expect(a.enviados).toHaveLength(3);
  });

  it('o silencio de uma janela nao cala a outra', () => {
    const a = janela();
    const b = janela();
    anunciarAusencia('gtkwave', 'falta');
    a.focar();
    anunciarAusencia('gtkwave', 'falta');
    expect(a.enviados).toEqual(AVISO);
    expect(b.enviados).toEqual(AVISO);
  });

  it('sem janela, ou com o envio falhando, nao lanca e nao gasta o aviso', () => {
    expect(() => anunciarAusencia('gtkwave', 'falta')).not.toThrow();
    const a = janela();
    const enviar = a.webContents.send;
    a.webContents.send = () => { throw new Error('pagina caiu'); };
    expect(() => anunciarAusencia('gtkwave', 'falta')).not.toThrow();
    a.webContents.send = enviar;
    anunciarAusencia('gtkwave', 'falta');
    expect(a.enviados).toEqual(AVISO);
  });
});
