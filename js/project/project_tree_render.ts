/**
 * project_tree_render.ts: RenderMixin do ProjectTreeManager.
 *
 * Camada de DOM/rendering: dado o state da classe (this.verilogFiles,
 * helpers de path), monta e atualiza as rows da file tree no
 * subcontainer .tree-view-verilog. Idempotente, uma key-based
 * reconciliation por path mantem rows existentes em lugar e so
 * adiciona/remove o delta.
 *
 * Mixed in via Object.assign(ProjectTreeManager.prototype, RenderMixin)
 * em file_mode.js. Cada metodo usa `this` da classe, com acesso a:
 *   - this.verilogFiles            (state mixin)
 *   - this._getProcessorForFile    (state mixin)
 *   - this.getFileExtension        (state mixin)
 *
 * NAO importa nada externo, render puro, sem IO. (O import abaixo e so de
 * tipo e some na compilacao.)
 */

import type { ArquivoDaArvore } from './project_tree_actions.js';

/** O que o mixin le de quem o recebe (o ProjectTreeManager). */
interface AnfitriaoDoRender {
    verilogFiles: ArquivoDaArvore[];
    missingFiles?: Array<{ name: string; path: string }> | null;
    getFileExtension(nome: string): string;
    _getProcessorForFile(file: ArquivoDaArvore): string | null;
}

/** Arquivo como o icone o recebe: os chamadores antigos passam so o nome. */
type ArquivoParaIcone = Partial<ArquivoDaArvore> | string | null | undefined;

/** Extensoes de Verilog: so elas mostram o papel no icone. */
const VERILOG = ['.v', '.sv', '.vh'];

/** Papel do arquivo, como a lista do .spf onde ele esta o diz. */
function papelDe(file: Partial<ArquivoDaArvore> | null | undefined): 'synthesizable' | 'testbench' | 'unclassified' {
    if (file?.category === 'testbench') return 'testbench';
    if (file?.category === 'unclassified') return 'unclassified';
    return 'synthesizable';
}

/** Dica de cada papel: chave de traducao e o texto em ingles se nao houver. */
const DICA_DO_PAPEL = {
    synthesizable: ['fileTree.role.synth', 'Synthesis'],
    testbench: ['fileTree.role.testbench', 'Testbench'],
    unclassified: ['fileTree.role.unclassified', 'No role yet: right-click and mark it as synthesis or testbench'],
} as const;

/** Traducao da chave, ou a reserva se o i18n nao subiu ou nao conhece a chave. */
function traduzir(chave: string, reserva: string): string {
    const v = window.t?.(chave);
    return v && v !== chave ? v : reserva;
}

export interface RenderizacaoDaArvore {
    renderTree(): void;
    _renderMissingFilesNotice(container: HTMLElement): void;
    _escapeHtml(s: unknown): string;
    refreshEditorFocusHighlight(): void;
    _updateFileItem(row: HTMLElement, file: ArquivoDaArvore): void;
    _createFileItem(file: ArquivoDaArvore): HTMLDivElement;
    _createProcessorSeparator(procName: string): HTMLDivElement;
    _getIconTooltip(file: Partial<ArquivoDaArvore> | null | undefined): string;
    getFileIcon(file: ArquivoParaIcone): string;
}

export const RenderMixin: RenderizacaoDaArvore & ThisType<AnfitriaoDoRender & RenderizacaoDaArvore> = {
    /**
     * Renderiza a file tree no subcontainer `.tree-view-verilog`.
     * CSS mostra so o subcontainer ativo via `#file-tree[data-active-view]`,
     * entao a standard tree e a hierarchical view (subcontainers proprios)
     * nao colidem com a gente. Ver js/tree/tree_view.js pro racional.
     *
     * KEY-BASED RECONCILER. Nunca faz `innerHTML = ''`. Compara
     * this.verilogFiles (keyed por path) contra rows existentes:
     *   - row cujo path sumiu  → removida
     *   - row ainda desejada   → atualizada in-place por _updateFileItem
     *                            (classes synth/testbench, icone)
     *   - path sem row ainda   → criada via _createFileItem e
     *                            insertBefore'd na posicao certa
     *                            (DOM trata insertBefore num node ja
     *                            attached como "move", entao rows no
     *                            slot certo viram no-op).
     *
     * Idempotent: mesmo input duas vezes = zero mutacoes na 2a chamada.
     */
    renderTree() {
        // Render no subcontainer dedicado. O estado active/visible da
        // view e owned pelo file-tree view controller, NAO chame
        // setActive('verilog') aqui, isso sincronizaria o DOM sem
        // avisar o controller, deixando _activeView dele preso no
        // valor inicial. Callers externos que queiram TANTO renderizar
        // QUANTO trocar a view visivel devem ir via
        // fileTreeViewController.showFileMode() (que invoca este
        // renderer via o renderer hook registrado).
        const container = window.treeView?.getContainer?.('verilog');
        if (!container) return;

        // Se chegamos aqui, ha um projeto ativo (renderTree so roda com
        // projeto). O card "no-project" (renderTreeEmptyState) vive neste
        // mesmo container quando nao ha projeto, limpa-o antes de pintar
        // a tree pra ele nao sobrar grudado acima dos arquivos.
        container.querySelector('.tree-empty-state')?.remove();

        // Card de arquivos faltantes, o .spf lista paths que nao
        // existem mais no disco (movidos / renomeados fora do Aurora /
        // deletados). loadConfiguration ja loga no console + filtra
        // pra nao quebrar a tree; este card surface o aviso pro usuario
        // no proprio file tree (sem precisar abrir devtools). Pintado
        // antes da reconciliacao das rows pra que sempre apareca no
        // topo, acima dos separadores.
        this._renderMissingFilesNotice?.(container);

        // Empty state, dropa data rows + separadores e mostra o
        // placeholder. Os separadores de processador PRECISAM sair aqui
        // tambem: este early-return pula a fase de reconciliacao la
        // embaixo (a unica que normalmente os remove), entao sem isso
        // os separadores do projeto anterior ficam presos na DOM ao
        // abrir um projeto novo e vazio.
        if (this.verilogFiles.length === 0) {
            container
                .querySelectorAll('.verilog-file-item, .verilog-processor-separator')
                .forEach((el) => el.remove());
            container.classList.add('verilog-empty');
            // Missing-files notice TAMBEM precisa rolar aqui: o caso
            // patologico e um projeto cujos arquivos sumiram TODOS do
            // disco (a tree fica vazia mas o usuario precisa ver o que
            // sumiu). Sem isso, o early-return abaixo pula a chamada
            // ja agendada no fluxo normal.
            this._renderMissingFilesNotice?.(container);
            if (!container.querySelector('.verilog-empty-state')) {
                const emptyState = document.createElement('div');
                emptyState.className = 'verilog-empty-state';
                emptyState.innerHTML = `
                    <i class="ph ph-folder-open verilog-empty-icon"></i>
                    <div class="verilog-empty-text">
                        <span data-i18n="fileTree.empty.title">${this._escapeHtml(traduzir('fileTree.empty.title', 'No synthesizable files'))}</span><br>
                        <strong data-i18n="fileTree.empty.hint">${this._escapeHtml(traduzir('fileTree.empty.hint', 'Drag and drop .v or .py files here'))}</strong>
                    </div>
                `;
                container.appendChild(emptyState);
            }
            return;
        }

        // Tem data → garante que nao sobrou placeholder.
        container.classList.remove('verilog-empty');
        container.querySelector('.verilog-empty-state')?.remove();

        // Agrupa arquivos por processador. Arquivos "comuns" (que nao
        // moram em <proc>/ ou na pasta de saida <proc>/<proc>/) ficam num
        // grupo sem nome que aparece primeiro, sem separador. Os
        // grupos por processador aparecem depois, em ordem alfabetica,
        // cada um precedido por um separador horizontal com o nome.
        const userFiles: ArquivoDaArvore[] = [];
        const procGroups = new Map<string, ArquivoDaArvore[]>(); // procName -> [files]
        for (const file of this.verilogFiles) {
            const proc = this._getProcessorForFile(file);
            if (!proc) {
                userFiles.push(file);
            } else {
                if (!procGroups.has(proc)) procGroups.set(proc, []);
                procGroups.get(proc)!.push(file);
            }
        }
        const procNames = [...procGroups.keys()].sort((a, b) => a.localeCompare(b));

        // Indexa rows e separadores existentes pra reconciliacao
        // path-keyed: rows certas sao reutilizadas/movidas, restos
        // viram lixo no fim.
        //
        // Defensivo contra duplicatas: se um render anterior deixou
        // mais de uma row com o mesmo data-file-path (por exemplo um
        // verilogFiles bichado por bug upstream), a primeira fica no
        // Map e as extras sao removidas imediatamente. Sem essa
        // limpeza, Map.set sobrescreve sem tirar do DOM, e as
        // duplicatas sobrevivem o "cleanup" no fim deste metodo.
        const existingFileRows = new Map<string | undefined, HTMLElement>();
        for (const row of container.querySelectorAll<HTMLElement>('.verilog-file-item')) {
            const key = row.dataset.filePath;
            if (existingFileRows.has(key)) {
                row.remove();
            } else {
                existingFileRows.set(key, row);
            }
        }
        const existingSeparators = new Map<string | undefined, HTMLElement>();
        for (const sep of container.querySelectorAll<HTMLElement>('.verilog-processor-separator')) {
            const key = sep.dataset.processorName;
            if (existingSeparators.has(key)) {
                sep.remove();
            } else {
                existingSeparators.set(key, sep);
            }
        }

        let prev: Node | null = null;
        const placeNode = (node: Node) => {
            const targetSibling = prev ? prev.nextSibling : container.firstChild;
            if (node !== targetSibling) container.insertBefore(node, targetSibling);
            prev = node;
        };
        const placeFile = (file: ArquivoDaArvore) => {
            let row = existingFileRows.get(file.path);
            if (row) {
                this._updateFileItem(row, file);
                existingFileRows.delete(file.path);
            } else {
                row = this._createFileItem(file);
            }
            placeNode(row);
        };
        const placeSeparator = (procName: string) => {
            let sep = existingSeparators.get(procName);
            if (sep) {
                existingSeparators.delete(procName);
            } else {
                sep = this._createProcessorSeparator(procName);
            }
            placeNode(sep);
        };

        // Show an "IMPORTED" section header before user files only when
        // there are also processor groups, without them the label is noise.
        // If the separator is NOT placed, it stays in existingSeparators and
        // the end-of-function cleanup removes it from the DOM automatically.
        const IMPORTED_KEY = '__imported__';
        if (userFiles.length > 0 && procNames.length > 0) {
            placeSeparator(IMPORTED_KEY);
        }

        for (const file of userFiles) placeFile(file);
        for (const procName of procNames) {
            placeSeparator(procName);
            for (const file of procGroups.get(procName)!) placeFile(file);
        }

        // Limpa rows / separadores que sobraram (arquivos removidos,
        // processadores que sumiram).
        for (const row of existingFileRows.values()) row.remove();
        for (const sep of existingSeparators.values()) sep.remove();

        // Repaint do highlight do arquivo em foco no Monaco. Render
        // pode ter recriado a row do arquivo focado, entao a classe
        // sobrevive ao reconciler so se for re-aplicada depois.
        this.refreshEditorFocusHighlight?.();
    },

    /**
     * Pinta (ou limpa) o card de "missing files" no topo do container
     * verilog. Usa `this.missingFiles` populado por loadConfiguration:
     *
     *   - lista vazia / undefined → card removido (idempotente)
     *   - lista nao-vazia         → card recriado com a lista de paths
     *
     * Posicao: primeiro filho do container (insertBefore com firstChild
     * como reference), entao a reconciliacao das rows abaixo nao
     * desloca o card. CSS controla o visual (warning subtil, sem
     * dominar a tree).
     */
    _renderMissingFilesNotice(container: HTMLElement) {
        const missing = Array.isArray(this.missingFiles) ? this.missingFiles : [];
        const existing = container.querySelector('.verilog-missing-notice');
        if (missing.length === 0) {
            existing?.remove();
            return;
        }
        // Reuso de DOM: se ja existe, atualiza o conteudo em vez de
        // recriar. Sem isso, render-em-loop faria o card piscar.
        const tr = (k: string, p?: Record<string, unknown>) => (window.t ? window.t(k, p) : k);
        const headline = missing.length === 1
            ? tr('fileTree.missingFiles.headlineOne')
            : tr('fileTree.missingFiles.headlineOther', { count: missing.length });
        const listItems = missing
            .map((f) => `<li><code>${this._escapeHtml(f.name)}</code><span class="verilog-missing-path" title="${this._escapeHtml(f.path)}">${this._escapeHtml(f.path)}</span></li>`)
            .join('');
        const html = `
            <div class="verilog-missing-head">
                <i class="ph ph-warning-circle"></i>
                <span>${headline}</span>
                <button class="verilog-missing-dismiss" type="button"
                        title="${this._escapeHtml(tr('fileTree.missingFiles.dismissTitle'))}"
                        aria-label="${this._escapeHtml(tr('fileTree.missingFiles.dismissTitle'))}">
                    <i class="ph ph-x"></i>
                </button>
            </div>
            <ul class="verilog-missing-list">${listItems}</ul>
        `;
        if (existing) {
            existing.innerHTML = html;
            return;
        }
        const card = document.createElement('div');
        card.className = 'verilog-missing-notice';
        card.innerHTML = html;
        container.insertBefore(card, container.firstChild);
    },

    /** Mesma escape policy usada por recent_projects.js, defensiva
     * pra paths/nomes com caracteres especiais. */
    _escapeHtml(s: unknown) {
        const div = document.createElement('div');
        div.textContent = s == null ? '' : String(s);
        return div.innerHTML;
    },

    /**
     * Marca a row do arquivo atualmente em foco no Monaco (considerando
     * split focado via TabManager.getEditingFilePath). Idempotente:
     * limpa highlight anterior e aplica no novo, no-op se path nao tem
     * row na tree (arquivo fora do projeto).
     */
    refreshEditorFocusHighlight() {
        const container = window.treeView?.getContainer?.('verilog');
        if (!container) return;
        const focusedPath = window.TabManager?.getEditingFilePath?.() || '';
        const norm = (p: string) => (p || '').replace(/\\/g, '/').toLowerCase();
        const target = norm(focusedPath);
        for (const row of container.querySelectorAll<HTMLElement>('.verilog-file-item')) {
            const rowPath = norm(row.dataset.filePath || '');
            row.classList.toggle('editor-focused', !!target && rowPath === target);
        }
    },

    /**
     * Atualiza as partes mutaveis de uma row existente (category class,
     * badge, top-level highlight) sem recria-la. O slot estrutural
     * keyed-por-path fica em lugar, so os diferenciadores visuais
     * mudam. Pura mutacao de DOM; nao precisa re-attachar listeners
     * porque a delegacao no nivel da tree (setupEventListeners)
     * dispatcha pelo handler certo via data-file-path, nao por indice.
     */
    _updateFileItem(row: HTMLElement, file: ArquivoDaArvore) {
        const papel = papelDe(file);
        row.classList.toggle('synthesizable', papel === 'synthesizable');
        row.classList.toggle('testbench', papel === 'testbench');
        row.classList.toggle('unclassified', papel === 'unclassified');
        row.classList.toggle('software', !!file.isSoftware);
        row.classList.toggle('top-level-file', !!file.isTopLevel);

        const info = row.querySelector('.verilog-file-info');
        if (!info) return;

        // Icone, recalcula porque depende de isTopLevel + category.
        // So mexe no DOM se a classe efetivamente mudou.
        const iconEl = info.querySelector<HTMLElement>('.verilog-file-icon');
        if (iconEl) {
            const desiredIcon = `${this.getFileIcon(file)} verilog-file-icon`;
            if (iconEl.className !== desiredIcon) iconEl.className = desiredIcon;
            const desiredIconTitle = this._getIconTooltip(file);
            if (desiredIconTitle) {
                if (iconEl.title !== desiredIconTitle) iconEl.title = desiredIconTitle;
            } else if (iconEl.hasAttribute('title')) {
                iconEl.removeAttribute('title');
            }
        }

        // Filename, so toca DOM se mudou (e.g. rename fora do Aurora).
        // Re-escrever o textNode a cada render flicka selecao em alguns
        // browsers.
        const nameEl = info.querySelector<HTMLElement>('.verilog-file-name');
        if (nameEl) {
            if (nameEl.textContent !== file.name) nameEl.textContent = file.name;
            const desiredTitle = file.path;
            if (nameEl.title !== desiredTitle) nameEl.title = desiredTitle;
        }

        // Badges legados: se uma versao anterior tinha desenhado um
        // .file-badge nesta linha, remove, o icone agora carrega
        // esse significado.
        const legacyBadge = info.querySelector('.file-badge');
        if (legacyBadge) legacyBadge.remove();

        // Toggle legado: versoes anteriores tinham um botao de toggle
        // synth/testbench na row. O papel agora se escolhe no botao
        // direito (TODO 13b); remove o botao se uma row antiga o tiver.
        const legacyToggle = row.querySelector('.category-toggle-wrapper');
        if (legacyToggle) legacyToggle.remove();
    },

    /**
     * Monta a DOM de uma row, sem listener per-row attachado. Todo
     * click / contextmenu e tratado pelo listener delegado em
     * setupEventListeners, esse listener acha o file por
     * `data-file-path`, entao reordenar, sortear ou updates parciais
     * nao precisam de listener bookkeeping.
     *
     * _updateFileItem espelha as partes mutaveis desse template, pra
     * que uma row criada aqui possa ser reutilizada/atualizada sem
     * recriar o HTML estrutural.
     */
    _createFileItem(file: ArquivoDaArvore) {
        const fileItem = document.createElement('div');
        fileItem.className = 'verilog-file-item';
        fileItem.dataset.filePath = file.path;

        const isSoftware = !!file.isSoftware;
        fileItem.classList.add(papelDe(file));
        if (isSoftware) fileItem.classList.add('software');
        if (file.isTopLevel) fileItem.classList.add('top-level-file');

        const icon = this.getFileIcon(file);
        const iconTitle = this._getIconTooltip(file);

        // Arquivos software (o .cmm/.cpp de <proc>/) nao
        // aparecem com botao de delete (sao gerenciados pelo proprio
        // processador). Apenas o icone + nome. Clicar abre o arquivo,
        // igual aos demais.
        //
        // O papel (sintese, testbench ou sem papel) vem do .spf, escolhido
        // pela pessoa no botao direito, e aparece na classe da row e no
        // icone. Nao ha botao de papel na propria row.
        const actionsHtml = isSoftware
            ? ''
            : `
                <div class="verilog-file-actions">
                    <button class="verilog-icon-btn delete-btn" data-action="delete"
                            title="Remove from tree">
                        <i class="ph ph-x"></i>
                    </button>
                </div>
            `;

        fileItem.innerHTML = `
            <div class="verilog-file-content">
                <div class="verilog-file-info">
                    <i class="${icon} verilog-file-icon"${iconTitle ? ` title="${iconTitle}"` : ''}></i>
                    <div class="verilog-file-name" title="${file.path}">${file.name}</div>
                </div>
                ${actionsHtml}
            </div>
        `;
        return fileItem;
    },

    /**
     * Cria o separador horizontal que marca o inicio de um grupo
     * de arquivos de processador na arvore.
     */
    _createProcessorSeparator(procName: string) {
        const isImported = procName === '__imported__';
        const sep = document.createElement('div');
        sep.className = 'verilog-processor-separator';
        if (isImported) sep.classList.add('verilog-imported-separator');
        sep.dataset.processorName = procName;
        // A lixeira so existe para processador de verdade: "Imported" e um
        // rotulo de secao, nao ha o que apagar. O nome NAO entra por HTML
        // (ele vem do .spf, e um projeto clonado pode trazer qualquer coisa
        // no lugar); vai por textContent logo abaixo, como o rotulo.
        sep.innerHTML = `
            <span class="verilog-processor-separator-line"></span>
            <span class="verilog-processor-separator-label"></span>
            ${isImported ? '' : '<button type="button" class="verilog-processor-delete" data-action="delete-processor" tabindex="-1"><i class="ph ph-trash" aria-hidden="true"></i></button>'}
            <span class="verilog-processor-separator-line"></span>
        `;
        sep.querySelector('.verilog-processor-separator-label')!.textContent =
            isImported ? (window.t?.('fileTree.importedSection') || 'Imported') : procName;
        const lixeira = sep.querySelector<HTMLButtonElement>('.verilog-processor-delete');
        if (lixeira) {
            const rotulo = (window.t?.('fileTree.crud.deleteProcessor') || 'Delete processor')
                + ` "${procName}"`;
            lixeira.title = rotulo;
            lixeira.setAttribute('aria-label', rotulo);
        }
        return sep;
    },

    /**
     * Tooltip do icone na linha. Para arquivos "top" (synth top ou
     * testbench top) conta o papel de top; para os demais .v/.sv
     * conta a categoria auto-detectada, sem o toggle na row, o
     * tooltip do icone e a unica forma de confirmar synth vs tb.
     */
    _getIconTooltip(file: Partial<ArquivoDaArvore> | null | undefined): string {
        if (file?.isTopLevel) {
            return file.category === 'testbench'
                ? 'This file is set as the project\'s Testbench top'
                : 'This file is set as the project\'s Top Level module';
        }
        const ext = this.getFileExtension(file?.name || '');
        if (ext === '.py' && file?.category === 'testbench') return 'Python cocotb testbench';
        if (VERILOG.includes(ext) || ext === '.py') {
            const [chave, reserva] = DICA_DO_PAPEL[papelDe(file)];
            return traduzir(chave, reserva);
        }
        return '';
    },

    /**
     * Icone de uma linha. Delega para TabManager.getFileIcon (a MESMA fonte de
     * verdade das abas do Monaco) para que um arquivo mostre exatamente o mesmo
     * icone na arvore e na aba, invariante pedido pelo usuario. Isso tambem
     * herda os mapeamentos que faltavam aqui (.h -> ph-file-c, .hpp -> ph-file-
     * cpp, .c/.cpp, .cmm -> C± customizado, etc.). A categoria synth/testbench
     * ja e comunicada pelo agrupamento da arvore, nao pelo formato do icone.
     * Tolerante a chamadores antigos que passavam so o nome (string).
     */
    getFileIcon(file: ArquivoParaIcone): string {
        const fileObj: Partial<ArquivoDaArvore> = (typeof file === 'string') ? { name: file } : (file || {});
        const name = fileObj.name || '';

        // Os DOIS topos, cada um com o seu icone.
        //
        // O comentario da linha que chama isto ja dizia que o icone "depende de
        // isTopLevel + category", e ele nao dependia: os dois topos e os
        // arquivos comuns saiam todos como `ph-cpu`, e a unica diferenca era a
        // cor da linha. Cor sozinha nao diz QUAL e a diferenca, e a pergunta
        // que a arvore precisa responder de relance e outra: onde a sintese
        // comeca, e onde a simulacao comeca.
        //
        // A coroa e o topo da hierarquia, que e literalmente o que o top level
        // e. O banquinho e a bancada de teste, que e o que "testbench" quer
        // dizer antes de virar jargao. Os dois vem do Phosphor, que ja e a
        // familia de icones da casa e viaja dentro do instalador; nenhum
        // desenho novo entra so por causa disto.
        //
        // Arquivo comum continua com o icone da extensao: marcar todo `.v` com
        // simbolo especial devolveria o problema, que e nao distinguir nada.
        if (fileObj.isTopLevel) {
            return fileObj.category === 'testbench' ? 'ph ph-stool' : 'ph ph-crown-simple';
        }

        // O papel que a pessoa escolheu (TODO 13b): chip para sintese, frasco
        // para testbench, interrogacao para o que ainda nao tem papel. So para
        // Verilog e so quando o papel veio junto; quem passa so o nome (as
        // abas, chamadores antigos) continua com o icone da extensao.
        if (VERILOG.includes(this.getFileExtension(name)) && fileObj.category) {
            const papel = papelDe(fileObj);
            if (papel === 'testbench') return 'ph ph-flask';
            if (papel === 'unclassified') return 'ph ph-question';
            return 'ph ph-cpu';
        }

        const fromTabs = window.TabManager?.getFileIcon?.(name);
        if (fromTabs) return fromTabs;

        // Fallback defensivo se TabManager ainda nao carregou.
        const ext = this.getFileExtension(name);
        if (ext === '.v' || ext === '.sv' || ext === '.vh') return 'ph ph-cpu';
        if (ext === '.py') return 'ph ph-file-py';
        // Fonte de processador: espelha o js/ui/language_glyph.ts de proposito,
        // em vez de importa-lo. Este mixin nao importa nada (ver o cabecalho) e
        // isto aqui e o galho defensivo: o caminho real e o TabManager logo
        // acima, que ja pergunta ao language_glyph.
        if (ext === '.cmm') return 'aurora-icon-cmm';
        if (ext === '.cpp') return 'aurora-icon-cpp';
        if (ext === '.txt') return 'ph ph-file-text';
        if (['.png', '.jpg', '.jpeg', '.gif', '.bmp', '.svg'].includes(ext)) return 'ph ph-image';
        return 'ph ph-file';
    },
};
