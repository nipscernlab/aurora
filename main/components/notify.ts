

/**
 * notify.ts: avisa a janela quando algo foi barrado por componente ausente.
 *
 * POR QUE ISTO NÃO FICOU NA INTERFACE
 * -----------------------------------
 * Decorar cada botão com "confira antes de clicar" é a mesma armadilha que a
 * verificação espalhada: funciona para os botões de hoje e falha no primeiro
 * caminho novo. Aqui o aviso sai do MESMO ponto que barrou, então vale para
 * botão, para a API de automação, para a Aurora Intelligence e para o que
 * ainda não existe.
 *
 * QUEM CHAMOU CONTINUA RECEBENDO O ERRO
 * -------------------------------------
 * Este aviso não substitui o retorno de erro, ele acompanha. Quem chamou
 * precisa saber que falhou para poder parar; o usuário precisa saber o que
 * fazer a respeito. São duas coisas diferentes e as duas têm que acontecer.
 *
 * O SILÊNCIO ENTRE AVISOS
 * -----------------------
 * Uma compilação tenta vários binários do mesmo componente em seguida. Sem a
 * pausa, uma única compilação empilharia meia dúzia de avisos idênticos, e o
 * efeito de um aviso repetido é a pessoa aprender a fechá-lo sem ler.
 *
 * UMA JANELA SÓ
 * -------------
 * O aviso vai para a janela da AURORA em que a pessoa mexeu por último. Ele
 * ia para todas, e dispensado numa continuava aberto nas outras, mesmo depois
 * de o componente ter sido instalado. Quem diz quais são as janelas é o
 * main/windows.ts, por `acompanharJanela`: o PRISM e a janela de atualização
 * não têm quem mostre o aviso e ficam de fora.
 * O main/main_windows.js sabe quais janelas existem, mas não qual foi a última
 * usada, e o portão que barra não recebe de quem foi o pedido.
 */

import type { BrowserWindow } from 'electron';

/** Quanto tempo o mesmo componente fica sem repetir o aviso na mesma janela. */
const SILENCIO_MS = 30000;

/**
 * As janelas da AURORA abertas, da usada há mais tempo para a última, e quando
 * cada uma recebeu o aviso de cada componente.
 */
const janelas = new Map<BrowserWindow, Map<string, number>>();

/** Passa a contar com esta janela, até ela fechar. Chamado ao criar cada uma. */
export function acompanharJanela(janela: BrowserWindow): void {
  const avisos = new Map<string, number>();
  const usada = () => {
    janelas.delete(janela);
    janelas.set(janela, avisos);
  };
  usada();
  janela.on('focus', usada);
  janela.on('closed', () => { janelas.delete(janela); });
}

/**
 * Anuncia que algo foi recusado por falta de componente.
 *
 * Nunca lança. É chamado de dentro do portão de execução, e um portão que
 * quebra ao tentar avisar seria pior do que um portão calado.
 */
export function anunciarAusencia(chave: string, mensagem: string): void {
  try {
    const ultima = [...janelas].filter(([janela]) => !janela.isDestroyed()).at(-1);
    if (!ultima) return;
    const [janela, avisos] = ultima;

    const agora = Date.now();
    if (agora - (avisos.get(chave) ?? -Infinity) < SILENCIO_MS) return;
    janela.webContents.send('componentes:ausente', { chave, mensagem });
    avisos.set(chave, agora);
  } catch (_) { /* avisar e cortesia; barrar ja aconteceu */ }
}
