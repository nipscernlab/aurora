/**
 * Tipos de shared_models.js, para os modulos .ts que o importam sem o tsc
 * reclamar de modulo sem declaracao. Mesma razao do tab_manager.d.ts.
 *
 * Declaracao PARCIAL, de proposito: so o que os .ts ja migrados usam.
 * Acrescente o proximo quando ele for preciso, e apague o arquivo quando o
 * shared_models.js virar .ts.
 */

import type * as Monaco from 'monaco-editor';

export const SharedModelRegistry: {
  /** O modelo do Monaco aberto para este arquivo, em qualquer painel, ou null. */
  getModel(filePath: string): Monaco.editor.ITextModel | null;
  /** O modelo do arquivo, criado na primeira vez; cada acquire pede um release. */
  acquire(filePath: string, content: string, language: string): Monaco.editor.ITextModel;
  /** Solta uma referencia; a ultima descarta o modelo. */
  release(filePath: string): void;
  /** Algum painel ainda segura este arquivo? */
  has(filePath: string): boolean;
  /** O texto difere do que foi gravado por ultimo? */
  isDirty(filePath: string): boolean;
  /** O texto de agora passa a ser o gravado. */
  markSaved(filePath: string): void;
};
