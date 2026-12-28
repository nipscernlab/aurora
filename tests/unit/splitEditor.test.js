// @vitest-environment happy-dom
//
// O editor dividido (js/editor/split_editor.ts): os paineis, as abas deles e o
// arraste entre um e outro. O Monaco e os vizinhos sao de mentira; o que se
// prova aqui e o DOM e quem cada gesto chama.

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

const f = vi.hoisted(() => ({
  api: { writeFile: vi.fn(), readFile: vi.fn(), previewRegister: vi.fn(), previewUnregister: vi.fn() },
  tm: {},
  em: { currentTheme: 'cmm-dark', getEditorForFile: vi.fn(), activeEditor: null },
  reg: {
    acquire: vi.fn(() => ({})), release: vi.fn(), has: vi.fn(() => false),
    isDirty: vi.fn(() => false), markSaved: vi.fn(), getModel: vi.fn(() => null),
  },
  dialogo: vi.fn(),
}));
vi.mock('../../js/app/electron_api.js', () => ({ electronAPI: f.api }));
vi.mock('../../js/tabs/tab_manager.js', () => ({ TabManager: f.tm, showUnsavedChangesDialog: f.dialogo }));
vi.mock('../../js/editor/monaco_editor.js', () => ({ EditorManager: f.em }));
vi.mock('../../js/editor/shared_models.js', () => ({ SharedModelRegistry: f.reg }));
vi.mock('../../js/editor/ai_selection_widget.js', () => ({ attachAiSelectionWidget: vi.fn() }));
vi.mock('../../js/editor/empty_placeholder.js', () => ({ installEmptyPlaceholder: vi.fn() }));
vi.mock('../../js/ai/chat_render.js', () => ({
  renderMarkdown: (md) => `<p>${md}</p>`, highlightCodeBlocks: vi.fn(), linkifyFileRefs: vi.fn(),
}));

const MIME = 'application/x-aurora-tab-path';
let SEM;
let ouvintes;

function editorFalso() {
  const ouve = (nome) => vi.fn((cb) => { ouvintes[nome] = cb; return { dispose: vi.fn() }; });
  return {
    layout: vi.fn(), focus: vi.fn(), dispose: vi.fn(), updateOptions: vi.fn(),
    getValue: vi.fn(() => 'texto'), getModel: vi.fn(() => ({ getLanguageId: () => 'verilog' })),
    getAction: vi.fn(() => ({ isSupported: () => true, run: vi.fn(async () => {}) })),
    onDidChangeModel: ouve('modelo'), onDidChangeModelLanguage: ouve('linguagem'),
    onDidFocusEditorWidget: ouve('foco'), onDidBlurEditorWidget: ouve('saida'),
    onDidChangeModelContent: ouve('conteudo'),
  };
}

/** Um evento de arraste com o dataTransfer que o DOM de teste nao traz. */
function arraste(tipo, { caminho = '', comDados = true, ...resto } = {}) {
  const ev = new Event(tipo, { bubbles: true, cancelable: true });
  const dados = { [MIME]: caminho };
  const dataTransfer = comDados
    ? { getData: (m) => dados[m], setData: (m, v) => { dados[m] = v; }, dropEffect: '', effectAllowed: '' }
    : null;
  for (const [k, v] of Object.entries({ dataTransfer, relatedTarget: null, ...resto })) {
    Object.defineProperty(ev, k, { value: v });
  }
  return ev;
}

const painel = (i = 0) => SEM.panes[i];
const aba = (i = 0) => painel(i).element.querySelector('.split-tab');

/** Divide o editor com `caminho` aberto no painel principal. */
async function dividir(caminho = 'C:/p/a.v') {
  f.tm.activeTab = caminho;
  f.tm.tabs.set(caminho, {});
  f.em.getEditorForFile.mockReturnValue(editorFalso());
  await SEM.createSplit();
}

beforeEach(async () => {
  vi.resetModules();
  vi.clearAllMocks();
  ouvintes = {};
  Object.assign(f.tm, {
    tabs: new Map(), activeTab: null, unsavedChanges: new Set(), untitledDocuments: new Map(),
    getDisplayName: undefined, getFileIcon: undefined, isUntitledPath: undefined,
    getInstanceCount: vi.fn(() => 2), addTab: vi.fn(), activateTab: vi.fn(), closeTab: vi.fn(),
    markFileAsModified: vi.fn(), markFileAsSaved: vi.fn(),
  });
  f.reg.has.mockReturnValue(false);
  f.reg.isDirty.mockReturnValue(false);
  f.reg.getModel.mockReturnValue(null);
  vi.stubGlobal('monaco', { editor: { create: vi.fn(editorFalso) } });
  document.body.innerHTML = '<div id="raiz"><div class="editor-container"></div></div><div id="editor-overlay"></div>';
  ({ SplitEditorManager: SEM } = await import('../../js/editor/split_editor.js'));
  SEM.initialize();
});

afterEach(() => {
  delete window.SplitEditorManager;
  delete window.SharedModelRegistry;
  delete window.EditorManager;
  vi.useRealTimers();
  vi.unstubAllGlobals();
  document.body.innerHTML = '';
});

describe('a aba do painel dividido', () => {
  it('mostra o nome do arquivo como texto, nunca como HTML (#276)', async () => {
    const nome = 'x<img src=q onerror=alert(1)>&\'".v';
    f.tm.getDisplayName = () => nome;
    f.tm.getFileIcon = () => 'ph"><b>solto</b>';
    await dividir();
    expect(aba().querySelector('.tab-name').textContent).toBe(nome);
    expect(aba().querySelector('img')).toBeNull();
    expect(aba().querySelector('b')).toBeNull();
    expect(aba().querySelector('i').className).toBe('ph"><b>solto</b>');
  });

  it('sem os ajudantes do TabManager, usa o fim do caminho e o icone comum', async () => {
    await dividir('C:\\p\\soma.v');
    expect(aba().querySelector('.tab-name').textContent).toBe('soma.v');
    expect(aba().querySelector('i').className).toBe('ph ph-file');
  });

  it('clique ativa, clique duplo fixa a previa e o X fecha', async () => {
    await dividir();
    await painel().openFile('C:/p/b.v', 'b', { preview: true });
    const b = painel().element.querySelector('[data-path="C:/p/b.v"]');
    expect(b.classList.contains('preview')).toBe(true);
    aba().click();
    expect(painel().activeFile).toBe('C:/p/a.v');
    b.dispatchEvent(new Event('dblclick', { bubbles: true }));
    expect(b.classList.contains('preview')).toBe(false);
    expect(painel().activeFile).toBe('C:/p/b.v');

    b.querySelector('.close-tab').dispatchEvent(new Event('dblclick', { bubbles: true }));
    b.querySelector('.close-tab').click();
    await vi.waitFor(() => expect(painel().tabs.has('C:/p/b.v')).toBe(false));
    expect(painel().activeFile).toBe('C:/p/a.v');
  });

  it('uma previa nova toma o lugar da anterior', async () => {
    await dividir();
    await painel().openFile('C:/p/b.v', 'b', { preview: true });
    await painel().openFile('C:/p/c.v', 'c', { preview: true });
    expect([...painel().tabs.keys()]).toEqual(['C:/p/a.v', 'C:/p/c.v']);
    expect(f.reg.release).toHaveBeenCalledWith('C:/p/b.v');
  });

  it('fechar a ultima aba fecha o painel; suja e ultima instancia, grava antes', async () => {
    await dividir();
    f.tm.getInstanceCount.mockReturnValue(1);
    f.reg.isDirty.mockReturnValue(true);
    f.reg.getModel.mockReturnValue({ getValue: () => 'novo' });
    f.dialogo.mockResolvedValue('save');
    await painel()._closeFile('C:/p/a.v');
    expect(f.dialogo).toHaveBeenCalledWith('a.v');
    expect(f.api.writeFile).toHaveBeenCalledWith('C:/p/a.v', 'novo');
    expect(SEM.panes).toEqual([]);
  });
});

describe('o arraste entre paineis', () => {
  it('leva a aba do painel dividido para o principal', async () => {
    await dividir();
    const ini = arraste('dragstart');
    aba().dispatchEvent(ini);
    expect(ini.dataTransfer.getData(MIME)).toBe('C:/p/a.v');
    expect(ini.dataTransfer.effectAllowed).toBe('move');

    const sobre = arraste('dragover');
    SEM.mainShell.dispatchEvent(sobre);
    expect(sobre.dataTransfer.dropEffect).toBe('move');
    expect(SEM.mainShell.classList.contains('split-pane-drop-target')).toBe(true);
    SEM.mainShell.dispatchEvent(arraste('dragleave', { relatedTarget: document.body }));
    expect(SEM.mainShell.classList.contains('split-pane-drop-target')).toBe(false);

    SEM.mainShell.dispatchEvent(arraste('drop', { caminho: 'C:/p/a.v' }));
    await vi.waitFor(() => expect(SEM.panes).toEqual([]));
    expect(f.tm.activateTab).toHaveBeenCalledWith('C:/p/a.v');
  });

  it('leva uma aba do principal para o dividido, com o texto que esta na tela', async () => {
    await dividir();
    window.SharedModelRegistry = { getModel: () => ({ getValue: () => 'vivo' }) };
    f.tm.tabs.set('C:/p/b.v', {});
    SEM._dragActive = true;
    SEM._dragSourcePane = 0;
    const el = painel().element;
    const sobre = arraste('dragover');
    el.dispatchEvent(sobre);
    expect(sobre.dataTransfer.dropEffect).toBe('move');
    el.dispatchEvent(arraste('dragleave', { relatedTarget: document.body }));
    expect(el.classList.contains('split-pane-drop-target')).toBe(false);
    el.dispatchEvent(arraste('drop', { caminho: 'C:/p/b.v' }));
    await vi.waitFor(() => expect(f.tm.closeTab).toHaveBeenCalledWith('C:/p/b.v'));
    expect(f.reg.acquire).toHaveBeenCalledWith('C:/p/b.v', 'vivo', expect.any(String));
  });

  it('um evento sem dataTransfer nao quebra nem move nada', async () => {
    await dividir();
    aba().dispatchEvent(arraste('dragstart', { comDados: false }));
    expect(SEM._dragActive).toBe(true);
    SEM.mainShell.dispatchEvent(arraste('dragover', { comDados: false }));
    SEM.mainShell.dispatchEvent(arraste('drop', { comDados: false }));
    SEM._dragActive = true;
    painel().element.dispatchEvent(arraste('dragover', { comDados: false }));
    painel().element.dispatchEvent(arraste('drop', { comDados: false }));
    expect(SEM.panes).toHaveLength(1);
    expect(f.tm.activateTab).not.toHaveBeenCalled();
  });
});

describe('o gerenciador', () => {
  it('abre no painel em foco: o principal pelo TabManager, o dividido nele mesmo', async () => {
    await SEM.openInFocusedPane('C:/p/z.v', 'z');
    expect(f.tm.addTab).toHaveBeenCalledWith('C:/p/z.v', 'z', {});
    await dividir();
    await SEM.openInFocusedPane('C:/p/b.v', 'b');
    expect(painel().tabs.has('C:/p/b.v')).toBe(true);
    expect(SEM.getFocusedFile()).toBe('C:/p/b.v');
  });

  it('o divisor redimensiona os dois paineis vizinhos', async () => {
    vi.stubGlobal('requestAnimationFrame', (cb) => { cb(0); return 1; });
    vi.stubGlobal('cancelAnimationFrame', vi.fn());
    await dividir();
    const [r] = SEM.resizers;
    Object.defineProperty(r.leftEl, 'offsetWidth', { value: 400 });
    Object.defineProperty(r.rightEl, 'offsetWidth', { value: 400 });
    r.element.dispatchEvent(new MouseEvent('mousedown', { clientX: 100, bubbles: true }));
    document.dispatchEvent(new MouseEvent('mousemove', { clientX: 150 }));
    document.dispatchEvent(new MouseEvent('mouseup'));
    expect(r.leftEl.style.flex).toContain('450px');
    expect(r.rightEl.style.flex).toContain('350px');
  });

  it('a varinha formata o editor em foco, e sem editor nao faz nada', async () => {
    await SEM.formatFocused();
    await dividir();
    const editor = SEM.getFocusedEditor();
    const run = vi.fn(async () => {});
    editor.getAction.mockReturnValue({ isSupported: () => true, run });
    await SEM.formatFocused();
    expect(run).toHaveBeenCalledOnce();
  });
});

describe('a previa renderizada', () => {
  it('markdown: redesenha quando o fonte muda e rola junto com ele', async () => {
    vi.stubGlobal('requestAnimationFrame', (cb) => { cb(0); return 1; });
    let mudou;
    const soltaModelo = vi.fn();
    const soltaRolagem = vi.fn();
    let texto = 'um';
    window.SharedModelRegistry = { getModel: () => ({
      getValue: () => texto, onDidChangeContent: (cb) => { mudou = cb; return { dispose: soltaModelo }; },
    }) };
    let rolou;
    const fonte = {
      getScrollHeight: () => 300, getLayoutInfo: () => ({ height: 100 }), getScrollTop: () => 100,
      setScrollTop: vi.fn(), onDidScrollChange: (cb) => { rolou = cb; return { dispose: soltaRolagem }; },
    };
    window.EditorManager = { getEditorForFile: () => fonte };
    await SEM.openRenderedPreview('C:/p/leia.md');
    const { editorDiv } = painel().tabs.get('C:/p/leia.md::preview');
    expect(editorDiv.innerHTML).toContain('um');
    expect(aba().querySelector('.tab-name').textContent).toBe('leia.md');
    expect(aba().draggable).toBe(false);
    texto = 'dois';
    mudou();
    expect(editorDiv.innerHTML).toContain('dois');
    rolou();
    editorDiv.dispatchEvent(new Event('scroll'));
    expect(fonte.setScrollTop).toHaveBeenCalled();

    await SEM.openRenderedPreview('C:/p/leia.md');
    expect(SEM.panes).toHaveLength(1);
    await painel()._closeFile('C:/p/leia.md::preview');
    expect(soltaModelo).toHaveBeenCalled();
    expect(soltaRolagem).toHaveBeenCalled();
  });

  it('html: usa a vaga do main e a devolve ao fechar', async () => {
    f.api.readFile.mockResolvedValue('<p>oi</p>');
    f.api.previewRegister.mockResolvedValue({ id: 'v1', url: 'about:blank' });
    await SEM.openRenderedPreview('C:/p/g.html');
    expect(f.api.previewRegister).toHaveBeenCalledWith('C:/p/g.html', '<p>oi</p>');
    expect(painel().element.querySelector('iframe').getAttribute('src')).toBe('about:blank');
    await painel()._closeFile('C:/p/g.html::preview');
    expect(f.api.previewUnregister).toHaveBeenCalledWith('v1');
  });

  it('nao abre para outro tipo, sem caminho ou sem vaga', async () => {
    await SEM.openRenderedPreview(null);
    await SEM.openRenderedPreview('C:/p/a.v');
    f.api.readFile.mockRejectedValue(new Error('sumiu'));
    f.api.previewRegister.mockResolvedValue(null);
    await SEM.openRenderedPreview('C:/p/g.html');
    expect(SEM.panes).toEqual([]);
  });
});
