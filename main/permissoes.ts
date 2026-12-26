/**
 * Que permissao de pagina a sessao concede, e a quem.
 *
 * Sem handler, o Electron concede tudo, e o iframe aurora-preview roda HTML
 * arbitrario do usuario. Por isso, desde 03/09/2026, a sessao nega por padrao
 * e registra a negativa no main.log, para um pedido legitimo aparecer ali em
 * vez de sumir calado.
 *
 * Duas permissoes passam:
 *
 * - `clipboard-sanitized-write`, para qualquer pagina: e a escrita saneada no
 *   clipboard, a do botao "copiar" de um export de grafico e a do Monaco.
 * - `clipboard-read`, so para as paginas da propria IDE: o colar do Shell
 *   (js/terminal/shell_terminal.ts) le o clipboard com
 *   `navigator.clipboard.readText()`, e com a negativa geral o Ctrl+V e o
 *   botao direito nao colavam nada, desde a v6.15.0. Ler o clipboard entrega o
 *   que a pessoa copiou de outro programa, entao uma pagina de fora (o preview,
 *   a aba do Surfer, o manual) continua sem essa permissao.
 *
 * Pagina da IDE e a que vem de dentro da pasta do aplicativo por file:// (o
 * dist/ empacotado, ou o do `npm start`) ou, fora do pacote, do servidor do
 * Vite do `npm run dev`.
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import log from 'electron-log';
import type { Session } from 'electron';

const PARA_TODAS = new Set(['clipboard-sanitized-write']);
const SO_DA_IDE = new Set(['clipboard-read']);

export interface OrigensDaIde {
  /** `app.getAppPath()`: a raiz do projeto no dev, o app.asar no pacote. */
  raizDoApp: string;
  /** `AURORA_RENDERER_URL`, so quando o app nao esta empacotado. */
  urlDev?: string;
}

function dentro(raiz: string, alvo: string): boolean {
  const rel = path.relative(path.resolve(raiz), path.resolve(alvo));
  return rel !== '' && !rel.startsWith('..') && !path.isAbsolute(rel);
}

/** A URL e de uma pagina da propria IDE? */
export function ehDaIde(url: string | undefined, origens: OrigensDaIde): boolean {
  if (!url) return false;
  let u: URL;
  try {
    u = new URL(url);
  } catch (_) {
    return false;
  }
  if (u.protocol === 'file:') {
    try {
      return dentro(origens.raizDoApp, fileURLToPath(u));
    } catch (_) {
      return false;
    }
  }
  if (!origens.urlDev) return false;
  try {
    return u.origin === new URL(origens.urlDev).origin;
  } catch (_) {
    return false;
  }
}

/** Quem pede: a URL do frame que pediu e se ele e o frame principal. */
export interface Pedinte {
  requestingUrl?: string;
  isMainFrame?: boolean;
}

/**
 * A permissao pedida por este frame passa?
 *
 * Decide pela URL do FRAME que pediu, nunca pela da janela: um iframe do
 * preview dentro do index.html tem a janela da IDE, mas nao e a IDE. Sem a URL
 * do frame (o Electron nao a manda na consulta de um subframe de outra
 * origem) ou vindo de um subframe, `clipboard-read` e negado.
 */
export function permitida(permissao: string, pedinte: Pedinte | undefined, origens: OrigensDaIde): boolean {
  if (PARA_TODAS.has(permissao)) return true;
  if (!SO_DA_IDE.has(permissao) || pedinte?.isMainFrame === false) return false;
  return ehDaIde(pedinte?.requestingUrl, origens);
}

type SessaoDePermissoes = Pick<Session, 'setPermissionRequestHandler' | 'setPermissionCheckHandler'>;

/** Instala na sessao os dois handlers, o do pedido e o da consulta, com a mesma regra. */
export function instalar(sessao: SessaoDePermissoes, origens: OrigensDaIde): void {
  sessao.setPermissionRequestHandler((wc, permissao, callback, details) => {
    const ok = permitida(permissao, details, origens);
    if (!ok) log.info(`[perm] negado: ${permissao} pedido por ${details?.requestingUrl || wc?.getURL?.() || '?'}`);
    callback(ok);
  });
  sessao.setPermissionCheckHandler((_wc, permissao, _origem, details) => permitida(permissao, details, origens));
}
