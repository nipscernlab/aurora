/**
 * Tipos de ai_selection_widget.js, para os modulos .ts que o importam sem o tsc
 * reclamar de modulo sem declaracao. Mesma razao do shared_models.d.ts.
 *
 * Apague o arquivo quando o ai_selection_widget.js virar .ts.
 */

import type * as Monaco from 'monaco-editor';

/** Liga ao editor a estrela que pergunta a IA sobre o trecho selecionado. */
export function attachAiSelectionWidget(
  editor: Monaco.editor.IStandaloneCodeEditor,
  opts?: { getFilePath?: () => string },
): void;
