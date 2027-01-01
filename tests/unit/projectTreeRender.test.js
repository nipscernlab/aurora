// @vitest-environment happy-dom
//
// Regression tests for the verilog view's key-based reconciler
// (RenderMixin in js/project/project_tree_render.js, mixed into
// ProjectTreeManager). ARCHITECTURE.md §8 calls this out explicitly:
// "Multiple identical-data renders are zero-mutation no-ops. Don't
// replace this with destroy-and-rebuild."
//
// The mixin imports nothing external, it reads `this` (verilogFiles,
// a couple of path helpers) and writes into the container handed back
// by window.treeView.getContainer('verilog'). So we drive it with a
// stub treeView pointing at a detached <div> and a hand-built `this`.
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { RenderMixin } from '../../js/project/project_tree_render.js';

/** Cheap, real-enough extension helper (mirrors the state mixin's). */
function getFileExtension(name) {
    const i = String(name || '').lastIndexOf('.');
    return i < 0 ? '' : name.slice(i).toLowerCase();
}

/**
 * Build a manager-like object carrying RenderMixin. `_getProcessorForFile`
 * reads an optional `proc` field off each file so tests can exercise the
 * grouping/separator paths without the real path-parsing logic.
 */
function makeManager(container) {
    window.treeView = { getContainer: (n) => (n === 'verilog' ? container : null) };
    return Object.assign(
        {
            verilogFiles: [],
            missingFiles: [],
            getFileExtension,
            _getProcessorForFile: (file) => file.proc ?? null,
        },
        RenderMixin,
    );
}

const f = (path, extra = {}) => ({ path, name: path.split('/').pop(), category: 'synthesizable', ...extra });

/** path -> the .verilog-file-item node currently rendered for it. */
function rowMap(container) {
    const map = new Map();
    for (const row of container.querySelectorAll('.verilog-file-item')) {
        map.set(row.dataset.filePath, row);
    }
    return map;
}

let container;
let mgr;

beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    mgr = makeManager(container);
});

afterEach(() => {
    document.body.innerHTML = '';
    delete window.treeView;
    vi.restoreAllMocks();
});

describe('RenderMixin.renderTree — basic projection', () => {
    it('renders one row per file, keyed by data-file-path', () => {
        mgr.verilogFiles = [f('a.v'), f('b.v'), f('c.v')];
        mgr.renderTree();

        const rows = container.querySelectorAll('.verilog-file-item');
        expect(rows.length).toBe(3);
        expect([...rows].map((r) => r.dataset.filePath)).toEqual(['a.v', 'b.v', 'c.v']);
    });

    it('reflects category in the row classes', () => {
        mgr.verilogFiles = [f('dut.v'), f('tb.v', { category: 'testbench' })];
        mgr.renderTree();

        const rows = rowMap(container);
        expect(rows.get('dut.v').classList.contains('synthesizable')).toBe(true);
        expect(rows.get('tb.v').classList.contains('testbench')).toBe(true);
    });
});

describe('RenderMixin.renderTree — key-based reconciliation (§8: zero-mutation no-ops)', () => {
    it('re-rendering identical data reuses the SAME row nodes (no rebuild)', () => {
        mgr.verilogFiles = [f('a.v'), f('b.v'), f('c.v')];
        mgr.renderTree();
        const before = rowMap(container);

        mgr.renderTree(); // identical input — must be a no-op on node identity
        const after = rowMap(container);

        for (const path of before.keys()) {
            expect(after.get(path)).toBe(before.get(path)); // same object, not a rebuild
        }
    });

    it('adding a file inserts only the new row, keeping existing instances', () => {
        mgr.verilogFiles = [f('a.v'), f('b.v')];
        mgr.renderTree();
        const before = rowMap(container);

        mgr.verilogFiles = [f('a.v'), f('b.v'), f('c.v')];
        mgr.renderTree();
        const after = rowMap(container);

        expect(after.get('a.v')).toBe(before.get('a.v'));
        expect(after.get('b.v')).toBe(before.get('b.v'));
        expect(after.get('c.v')).toBeTruthy();
        expect(before.has('c.v')).toBe(false); // genuinely new
        expect(after.size).toBe(3);
    });

    it('removing a file drops only its row', () => {
        mgr.verilogFiles = [f('a.v'), f('b.v'), f('c.v')];
        mgr.renderTree();
        const before = rowMap(container);

        mgr.verilogFiles = [f('a.v'), f('c.v')];
        mgr.renderTree();
        const after = rowMap(container);

        expect(after.has('b.v')).toBe(false);
        expect(before.get('b.v').isConnected).toBe(false); // detached from DOM
        expect(after.get('a.v')).toBe(before.get('a.v'));
        expect(after.get('c.v')).toBe(before.get('c.v'));
    });

    it('reorders existing rows in place rather than recreating them', () => {
        mgr.verilogFiles = [f('a.v'), f('b.v'), f('c.v')];
        mgr.renderTree();
        const before = rowMap(container);

        mgr.verilogFiles = [f('c.v'), f('a.v'), f('b.v')];
        mgr.renderTree();
        const after = rowMap(container);

        // Same instances, new order.
        expect(after.get('a.v')).toBe(before.get('a.v'));
        expect(after.get('c.v')).toBe(before.get('c.v'));
        expect([...container.querySelectorAll('.verilog-file-item')].map((r) => r.dataset.filePath))
            .toEqual(['c.v', 'a.v', 'b.v']);
    });

    it('collapses pre-existing duplicate rows for the same path', () => {
        mgr.verilogFiles = [f('a.v')];
        mgr.renderTree();
        // Simulate a row a buggy upstream render could have left behind.
        const dup = container.querySelector('.verilog-file-item').cloneNode(true);
        container.appendChild(dup);
        expect(container.querySelectorAll('.verilog-file-item').length).toBe(2);

        mgr.renderTree();
        expect(container.querySelectorAll('[data-file-path="a.v"]').length).toBe(1);
    });
});

describe('RenderMixin.renderTree — empty state', () => {
    it('shows the empty placeholder and clears rows when there are no files', () => {
        mgr.verilogFiles = [f('a.v'), f('b.v')];
        mgr.renderTree();
        expect(container.querySelectorAll('.verilog-file-item').length).toBe(2);

        mgr.verilogFiles = [];
        mgr.renderTree();
        expect(container.querySelectorAll('.verilog-file-item').length).toBe(0);
        expect(container.classList.contains('verilog-empty')).toBe(true);
        expect(container.querySelector('.verilog-empty-state')).toBeTruthy();
    });

    // The text was written in English in the code (#426). The attributes are
    // what makes an open tree follow a change of language.
    it('speaks the language of the interface, and English before i18n is up', () => {
        const texts = () => [...container.querySelectorAll('.verilog-empty-text [data-i18n]')]
            .map((el) => [el.getAttribute('data-i18n'), el.textContent]);
        mgr.renderTree();
        expect(texts()).toEqual([
            ['fileTree.empty.title', 'No synthesizable files'],
            ['fileTree.empty.hint', 'Drag and drop .v or .py files here'],
        ]);
        container.innerHTML = '';
        window.t = (key) => ({ 'fileTree.empty.title': 'Nenhum <arquivo>' })[key] || key;
        try {
            mgr.renderTree();
            expect(texts()[0]).toEqual(['fileTree.empty.title', 'Nenhum <arquivo>']);
        } finally { delete window.t; }
    });

    it('drops stale processor separators when the project empties out', () => {
        mgr.verilogFiles = [f('top.v'), f('P/Hardware/x.v', { proc: 'P' })];
        mgr.renderTree();
        expect(container.querySelector('.verilog-processor-separator')).toBeTruthy();

        mgr.verilogFiles = [];
        mgr.renderTree();
        expect(container.querySelector('.verilog-processor-separator')).toBeNull();
    });
});

describe('RenderMixin.renderTree — processor grouping', () => {
    it('emits a processor separator per group and an "Imported" header only when user files coexist', () => {
        mgr.verilogFiles = [
            f('user.v'), // no proc → imported/user file
            f('P/Hardware/a.v', { proc: 'P' }),
            f('Q/Hardware/b.v', { proc: 'Q' }),
        ];
        mgr.renderTree();

        const seps = [...container.querySelectorAll('.verilog-processor-separator')]
            .map((s) => s.dataset.processorName);
        expect(seps).toContain('P');
        expect(seps).toContain('Q');
        expect(seps).toContain('__imported__'); // user files + procs → Imported header shown
    });

    it('o cabecalho dos importados passa pela traducao, com o ingles de reserva', () => {
        const rotulo = () => container
            .querySelector('.verilog-imported-separator .verilog-processor-separator-label')?.textContent;
        mgr.verilogFiles = [f('user.v'), f('P/a.v', { proc: 'P' })];
        try {
            window.t = (k) => (k === 'fileTree.importedSection' ? 'Importados' : undefined);
            mgr.renderTree();
            expect(rotulo()).toBe('Importados');
        } finally {
            delete window.t;
        }
        container.innerHTML = '';
        mgr.renderTree();
        expect(rotulo()).toBe('Imported');
    });

    it('omits the "Imported" header when every file belongs to a processor', () => {
        mgr.verilogFiles = [
            f('P/Hardware/a.v', { proc: 'P' }),
            f('P/Hardware/b.v', { proc: 'P' }),
        ];
        mgr.renderTree();

        const seps = [...container.querySelectorAll('.verilog-processor-separator')]
            .map((s) => s.dataset.processorName);
        expect(seps).toEqual(['P']); // only the processor separator, no __imported__
    });
});

describe('RenderMixin.renderTree — missing-files notice', () => {
    it('renders a notice card listing missing files and removes it once cleared', () => {
        mgr.verilogFiles = [f('a.v')];
        mgr.missingFiles = [{ name: 'gone.v', path: '/proj/gone.v' }];
        mgr.renderTree();
        expect(container.querySelector('.verilog-missing-notice')).toBeTruthy();

        mgr.missingFiles = [];
        mgr.renderTree();
        expect(container.querySelector('.verilog-missing-notice')).toBeNull();
    });
});

describe('RenderMixin.getFileIcon — os dois topos', () => {
    // A pergunta que a arvore precisa responder de relance e onde a sintese
    // comeca e onde a simulacao comeca. Antes disto os dois topos e os arquivos
    // comuns saiam com o mesmo icone, e a unica diferenca era a cor da linha:
    // cor sozinha nao diz QUAL e a diferenca.
    it('o topo de sintese ganha a coroa', () => {
        expect(mgr.getFileIcon(f('/proj/top.v', { isTopLevel: true })))
            .toBe('ph ph-crown-simple');
    });

    it('o topo de testbench ganha o banquinho', () => {
        expect(mgr.getFileIcon(f('/proj/tb.v', { isTopLevel: true, category: 'testbench' })))
            .toBe('ph ph-stool');
    });

    it('arquivo comum continua com o icone da extensao', () => {
        // Marcar todo `.v` com simbolo especial devolveria o problema.
        expect(mgr.getFileIcon(f('/proj/ula.v'))).not.toBe('ph ph-crown-simple');
        expect(mgr.getFileIcon(f('/proj/tb2.v', { category: 'testbench' }))).not.toBe('ph ph-stool');
    });

    it('a linha da arvore desenha o icone escolhido', () => {
        mgr.verilogFiles = [
            f('/proj/top.v', { isTopLevel: true }),
            f('/proj/tb.v', { isTopLevel: true, category: 'testbench' }),
        ];
        mgr.renderTree();
        const linhas = rowMap(container);
        expect(linhas.get('/proj/top.v').querySelector('.verilog-file-icon').className)
            .toContain('ph-crown-simple');
        expect(linhas.get('/proj/tb.v').querySelector('.verilog-file-icon').className)
            .toContain('ph-stool');
    });
});

// Caracterizacao das linhas que faltavam (09/10/2026), antes de o arquivo
// virar .ts e de os icones passarem a mostrar o papel de cada arquivo.
describe('RenderMixin, o que faltava cobrir', () => {
    it('sem container verilog, renderTree e o destaque nao fazem nada', () => {
        window.treeView = { getContainer: () => null };
        mgr.verilogFiles = [f('a.v')];
        mgr.renderTree();
        mgr.refreshEditorFocusHighlight();
        expect(container.children.length).toBe(0);
    });

    it('separador repetido sai, separador existente e reaproveitado, separador orfao sai', () => {
        mgr.verilogFiles = [f('a.v'), f('cpu/Hardware/cpu.v', { proc: 'cpu' })];
        mgr.renderTree();
        const sepCpu = container.querySelector('[data-processor-name="cpu"]');
        const extra = mgr._createProcessorSeparator('cpu');
        const velho = mgr._createProcessorSeparator('dsp');
        container.append(extra, velho);
        mgr.renderTree();
        expect(container.querySelectorAll('[data-processor-name="cpu"]')).toHaveLength(1);
        expect(container.querySelector('[data-processor-name="cpu"]')).toBe(sepCpu);
        expect(container.querySelector('[data-processor-name="dsp"]')).toBeNull();
    });

    it('aviso de arquivos sumidos e atualizado no lugar', () => {
        mgr.missingFiles = [{ name: 'x.v', path: 'C:/x.v' }];
        mgr.verilogFiles = [f('a.v')];
        mgr.renderTree();
        const card = container.querySelector('.verilog-missing-notice');
        mgr.missingFiles = [{ name: 'x.v', path: 'C:/x.v' }, { name: 'y.v', path: 'C:/y.v' }];
        mgr.renderTree();
        expect(container.querySelector('.verilog-missing-notice')).toBe(card);
        expect(card.querySelectorAll('li')).toHaveLength(2);
    });

    it('linha existente: icone, tooltip, nome e titulo seguem o arquivo', () => {
        mgr.verilogFiles = [f('a.v')];
        mgr.renderTree();
        const row = container.querySelector('.verilog-file-item');
        const icone = row.querySelector('.verilog-file-icon');
        mgr.verilogFiles = [f('a.v', { name: 'novo.v', isTopLevel: true })];
        mgr.renderTree();
        expect(icone.className).toBe('ph ph-crown-simple verilog-file-icon');
        expect(icone.title).toBe('This file is set as the project\'s Top Level module');
        expect(row.querySelector('.verilog-file-name').textContent).toBe('novo.v');
        mgr.verilogFiles = [f('a.v', { name: 'nota.txt' })];
        mgr.renderTree();
        expect(icone.hasAttribute('title')).toBe(false);
        icone.title = 'sobra';
        mgr._updateFileItem(row, f('a.v', { name: 'nota.txt' }));
        expect(icone.hasAttribute('title')).toBe(false);
        mgr._updateFileItem(row, f('outro/caminho.v'));
        expect(row.querySelector('.verilog-file-name').title).toBe('outro/caminho.v');
    });

    it('linha sem a parte de informacao so troca as classes', () => {
        const row = document.createElement('div');
        mgr._updateFileItem(row, f('a.v', { category: 'testbench', isSoftware: true }));
        expect([...row.classList].sort()).toEqual(['software', 'testbench']);
    });

    it('restos de versoes antigas (selo e chave de categoria) saem', () => {
        mgr.verilogFiles = [f('a.v')];
        mgr.renderTree();
        const row = container.querySelector('.verilog-file-item');
        row.querySelector('.verilog-file-info').insertAdjacentHTML('beforeend', '<span class="file-badge"></span>');
        row.insertAdjacentHTML('beforeend', '<div class="category-toggle-wrapper"></div>');
        mgr.renderTree();
        expect(row.querySelector('.file-badge')).toBeNull();
        expect(row.querySelector('.category-toggle-wrapper')).toBeNull();
    });

    it('arquivo de software ganha a classe e nao tem lixeira', () => {
        const row = mgr._createFileItem(f('cpu/Software/cpu.cmm', { isSoftware: true }));
        expect(row.classList.contains('software')).toBe(true);
        expect(row.querySelector('[data-action="delete"]')).toBeNull();
    });

    it('tooltip de .py e de testbench comum', () => {
        expect(mgr._getIconTooltip(f('t.py', { category: 'testbench' }))).toBe('Python cocotb testbench');
        expect(mgr._getIconTooltip(f('t.v', { category: 'testbench' }))).toBe('Testbench');
    });

    it('icone vem do TabManager quando ele responde; senao, pela extensao', () => {
        window.TabManager = { getFileIcon: () => 'icone-da-aba' };
        expect(mgr.getFileIcon('a.v')).toBe('icone-da-aba');
        delete window.TabManager;
        const casos = {
            'a.v': 'ph ph-cpu', 'a.vh': 'ph ph-cpu', 't.py': 'ph ph-file-py',
            'p.cmm': 'aurora-icon-cmm', 'p.cpp': 'aurora-icon-cpp', 'n.txt': 'ph ph-file-text',
            'i.PNG': 'ph ph-image', 'x.bin': 'ph ph-file',
        };
        for (const [nome, icone] of Object.entries(casos)) expect(mgr.getFileIcon(nome)).toBe(icone);
        expect(mgr.getFileIcon(null)).toBe('ph ph-file');
    });
});

// Passo 2 do TODO 13b (09/10/2026): o icone diz o papel que a pessoa escolheu.
// Coroa e banquinho para os dois topos (ja eram), chip para sintese, frasco
// para testbench e interrogacao para o que ainda nao tem papel. So na arvore:
// as abas continuam com o icone da extensao.
describe('icones dos papeis', () => {
    beforeEach(() => { window.TabManager = { getFileIcon: () => 'icone-da-aba' }; });
    afterEach(() => { delete window.TabManager; delete window.t; });

    it('cada papel de um Verilog tem o seu icone, por cima do icone da aba', () => {
        expect(mgr.getFileIcon(f('a.v'))).toBe('ph ph-cpu');
        expect(mgr.getFileIcon(f('a.sv', { category: 'testbench' }))).toBe('ph ph-flask');
        expect(mgr.getFileIcon(f('a.vh', { category: 'unclassified' }))).toBe('ph ph-question');
        expect(mgr.getFileIcon(f('top.v', { isTopLevel: true }))).toBe('ph ph-crown-simple');
        expect(mgr.getFileIcon(f('tb.v', { isTopLevel: true, category: 'testbench' }))).toBe('ph ph-stool');
    });

    it('fora do Verilog, ou sem papel informado, vale o icone da aba', () => {
        expect(mgr.getFileIcon(f('t.py', { category: 'testbench' }))).toBe('icone-da-aba');
        expect(mgr.getFileIcon(f('cpu.cmm', { isSoftware: true }))).toBe('icone-da-aba');
        expect(mgr.getFileIcon('a.v')).toBe('icone-da-aba');
        expect(mgr.getFileIcon({ name: 'a.v', path: 'a.v' })).toBe('icone-da-aba');
    });

    it('a dica diz o papel, e a do sem papel diz o que fazer', () => {
        expect(mgr._getIconTooltip(f('a.v'))).toBe('Synthesis');
        expect(mgr._getIconTooltip(f('a.v', { category: 'unclassified' })))
            .toBe('No role yet: right-click and mark it as synthesis or testbench');
        window.t = (k) => `T:${k}`;
        expect(mgr._getIconTooltip(f('a.v'))).toBe('T:fileTree.role.synth');
        expect(mgr._getIconTooltip(f('a.v', { category: 'testbench' }))).toBe('T:fileTree.role.testbench');
        expect(mgr._getIconTooltip(f('a.v', { category: 'unclassified' }))).toBe('T:fileTree.role.unclassified');
        window.t = (k) => k;
        expect(mgr._getIconTooltip(f('a.v'))).toBe('Synthesis');
    });

    it('a linha sem papel tem classe propria, e troca quando ganha papel', () => {
        const row = mgr._createFileItem(f('x.v', { category: 'unclassified' }));
        expect(row.classList.contains('unclassified')).toBe(true);
        expect(row.classList.contains('synthesizable')).toBe(false);
        mgr._updateFileItem(row, f('x.v', { category: 'testbench' }));
        expect([...row.classList].sort()).toEqual(['testbench', 'verilog-file-item']);
        mgr._updateFileItem(row, f('x.v', { category: 'unclassified' }));
        expect(row.classList.contains('unclassified')).toBe(true);
        expect(row.classList.contains('synthesizable')).toBe(false);
    });
});
