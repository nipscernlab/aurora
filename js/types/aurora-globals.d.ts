/**
 * aurora-globals.d.ts: ambient declarations for Aurora's window-global surface.
 *
 * Aurora's renderer shares state through `window.*` globals (no bundler/import
 * graph). As modules migrate to TS they need these typed. This file grows
 * incrementally: add a method/global here the first time a converted .ts touches
 * it. Type-only, emits no JS.
 */

/** Result of electronAPI.getPythonStatus(), the bundled-Python probe. */
interface PythonStatus {
  ok: boolean;
  isBundled?: boolean;
  hasCocotb?: boolean;
  expectedCocotbVersion?: string;
  cocotbVersion?: string;
  pythonPath: string;
}

/** O diagnostico do relato de problema, como o main o coleta. */
interface DiagnosticoDoRelato {
  versao?: string;
  sistema?: string;
  memoriaGB?: number;
  nucleos?: number;
  discoLivreGB?: number | null;
  componentes?: string;
  electron?: string;
  chrome?: string;
  node?: string;
  empacotado?: boolean;
  log?: string;
  [k: string]: unknown;
}

/** Subset of the preload's electronAPI used by already-migrated .ts modules. */
interface AuroraElectronAPI {
  joinPath(...parts: string[]): Promise<string>;
  dirname(p: string): Promise<string>;
  fileExists(path: string): Promise<boolean>;
  readFile(path: string, options?: { encoding?: string }): Promise<string>;
  writeFile(path: string, content: string): Promise<void>;
  mkdir(path: string): Promise<void>;
  /** mkdir -p: cria .aurora, Temp e a pasta do processador de uma vez. */
  createDirectory(path: string): Promise<void>;
  deleteFile(path: string): Promise<unknown>;
  /** Apaga arquivo ou pasta (a pasta com tudo dentro). */
  deleteFileOrDirectory(path: string): Promise<unknown>;
  copyFile(src: string, dest: string): Promise<void>;
  /** Entradas de uma pasta, com a marca de quem e diretorio. */
  getFolderFiles(path: string): Promise<Array<{ name: string, path: string, isDirectory?: boolean }>>;
  /** stat de um caminho (main/ipc/files.js). */
  getFileStats(path: string): Promise<{ isDirectory?: boolean; isDir?: boolean; isFile?: boolean; size?: number; mtime?: number } | null>;
  /** A area de espera do desfazer da arvore (main/ipc/tree_undo.js): guardar, devolver e mandar para a Lixeira. */
  undoStage(path: string): Promise<{ success: boolean; token?: string; error?: string } | null>;
  undoRestore(token: string, destino: string): Promise<{ success: boolean; error?: string } | null>;
  undoDiscard(token: string): Promise<{ success: boolean; error?: string } | null>;
  listFilesInDirectory(dir: string): Promise<string[]>;
  renamePath(oldPath: string, newPath: string, opts?: { overwrite?: boolean }):
    Promise<{ success: boolean; code?: string; error?: string; path?: string }>;
  trashPath(path: string): Promise<{ success: boolean; error?: string }>;
  copyAnyPath(src: string, dest: string, opts?: { overwrite?: boolean }):
    Promise<{ success: boolean; code?: string; error?: string; path?: string }>;
  getComponentsPath(): Promise<string>;
  /** O projeto desta janela no main (main/ipc/project.js), a reserva quando o ProjectStore ainda esta vazio. */
  getCurrentProject(): Promise<{ projectOpen?: boolean; spfPath?: string | null; projectPath?: string | null }>;
  /**
   * A saida ao vivo do executor de specs (main/compile/executor.js); devolve
   * quem desliga o ouvinte. Opcional porque fora do Electron nao ha fluxo.
   */
  onExecSpecStream?(cb: (payload: { type?: string; data?: string } | null | undefined) => void): () => void;
  /** O laptop esta na bateria (main/ipc/system.js)? */
  isOnBattery?(): Promise<boolean>;
  /** Um open 'r+' que nao altera nada: o arquivo aceita ser sobrescrito? (main/ipc/files.js) */
  checkFileWritable?(path: string): Promise<{ exists: boolean; writable: boolean; code?: string } | null>;
  /** Mata o filho que o executor de specs deixou parqueado (so ele, nao por nome). */
  killCurrentSpecProcess?(): Promise<unknown>;
  /** Os visualizadores de onda (main/ipc/compile.js). */
  launchGtkwaveOnly(opts: { gtkwaveBin: string; args: string[]; workingDir: string }):
    Promise<{ success: boolean; gtkwavePid?: number; message?: string }>;
  launchSurfer(opts: { surferBin: string; args: string[]; workingDir: string; multiWindow: boolean }):
    Promise<{ success: boolean; surferPid?: number; message?: string }>;
  /** Os tradutores de valor do Surfer, gravados na pasta global de mapeamentos. */
  writeSurferMappings(mappings: Array<{ name: string; content: string }>):
    Promise<{ success?: boolean; written?: unknown[]; failed?: unknown[] } | null | undefined>;
  /** Decodifica padroes de bits de complexos pelo comp2gtkw. */
  decodeComplex(payload: { exePath: string; values: string[] }):
    Promise<{ success?: boolean; decoded?: unknown } | null | undefined>;
  /** O Surfer numa aba do editor (main/ipc/surfer_tab.js). */
  surferTabAvailable?(): Promise<boolean>;
  /** Derruba o servidor da onda de uma aba do Surfer (fechar a aba). */
  surferTabStop?(tabId: string): Promise<unknown>;
  /** A URL e o preload da pagina do PRISM numa aba (main/ipc/prism.ts). */
  prismTabPage?(): Promise<{ ok: boolean; url?: string; preload?: string; error?: string } | null | undefined>;
  surferTabServe(opts: {
    surferBin: string; waveFile: string; tabId: string;
    suclFile: string | null; stateFile: string | null;
    mappings: Array<{ name: string; content: string }>; stateSavePath: string | null;
  }): Promise<{ success?: boolean; pageUrl?: string; message?: string } | null | undefined>;
  /** O "salvar" de dentro da aba gravou o estado no projeto. */
  onSurferTabStateSaved?(cb: (dados: { tabId: string; path: string }) => void): void;
  /** O cliente WASM da aba buscou a onda (surfer-tab:wave-served); tira o veu de carregamento. */
  onSurferTabWaveServed?(cb: (dados: { tabId?: unknown }) => void): void;
  /** Os bytes de um arquivo (imagem, PDF), como o Buffer chega pelo IPC. */
  readFileBuffer(path: string): Promise<Uint8Array>;
  /**
   * Manda um comando para a pagina do PRISM (a simulacao logica interativa).
   * Este e o lado de QUEM PEDE, o renderer principal; os dois abaixo sao o
   * lado de quem executa, a propria pagina do PRISM (preload_prism.js).
   */
  prismCommand(cmd: Record<string, unknown>):
    Promise<{ ok: boolean, data?: unknown, error?: string } | null | undefined>;
  /**
   * O resto do que a pagina do PRISM usa do bridge (preload_prism.js). Varios
   * devolvem estrutura do digitaljs ou do Yosys, que nao tem tipo publicado,
   * e por isso sao `unknown`: quem consome ja trata como dado externo.
   */
  getPrismCompilationPaths(): Promise<any>;
  generateSVGFromModule(...args: any[]): Promise<any>;
  buildDigitalJS(...args: any[]): Promise<any>;
  prismRecompile(...args: any[]): Promise<any>;
  exportWave(...args: any[]): Promise<any>;
  openSourceFile(...args: any[]): Promise<any>;
  logToTerminal(...args: unknown[]): void;
  onCompilationComplete(cb: (...args: unknown[]) => void): void;
  /** Controles da janela propria do PRISM. */
  onWindowState(cb: (estado: unknown) => void): void;
  windowMinimize(): void;
  windowMaximizeToggle(): void;
  windowClose(): void;
  /** A pagina do PRISM recebe o comando que o main entregou. */
  onPrismCommand?(callback: (id: string, cmd: Record<string, unknown>) => void): void;
  /** ...e responde por aqui, com o mesmo id. */
  replyPrismCommand?(id: string, result: unknown): void;
  /** O catalogo dos projetos de exemplo. */
  exemplosListar?(): Promise<{ ok: boolean, exemplos?: unknown[] } | undefined>;
  /** Cria os projetos de exemplo numa pasta que o usuario escolhe. */
  exemplosInstalar?(): Promise<{
    ok: boolean, cancelado?: boolean, pasta?: string, criados?: unknown[], pulados?: unknown[],
  } | undefined>;
  /** Procura no manual do SAPHO e devolve as paginas mais proximas. */
  docsBuscar?(query: string, options?: Record<string, unknown>):
    Promise<{ ok: boolean, resultados?: unknown[], total?: number, online?: boolean } | undefined>;
  /** Le uma pagina do manual. */
  docsLer?(pagePath: string, options?: Record<string, unknown>):
    Promise<{ ok: boolean, caminho?: string, titulo?: string, texto?: string, truncado?: boolean } | undefined>;
  /** Confere uma citacao do manual contra o arquivo em disco. */
  docsCitar?(pagePath: string, locator: string):
    Promise<{ ok: boolean, erro?: string, error?: string, pagina?: string, titulo?: string, trecho?: string, versao?: string } | undefined>;
  /** O manual esta instalado nesta maquina, e em que versao. */
  docsStatus?(): Promise<unknown>;
  /** Abre um capitulo do manual na janela propria da documentacao. */
  docsOpenHelp?(pagina: string, opcoes?: Record<string, unknown>):
    Promise<{ ok: boolean; motivo?: string; versao?: string } | undefined>;
  /** Se o realce do trecho pedido no docsOpenHelp achou a frase na pagina. */
  docsRealceDesfecho?(): Promise<{ achou?: boolean; motivo?: string } | null | undefined>;
  /** Abre uma URL no navegador do sistema. Recusa `file://` de proposito. */
  openExternal?(url: string): Promise<unknown>;
  getAppVersion?(): Promise<string>;
  /** Cria a pasta do processador, o fonte e a entrada no .spf. */
  createProcessorProject(formData: Record<string, unknown>):
    Promise<{ success: boolean, path?: string, message?: string }>;
  /** Pede ao main que a arvore de arquivos se redesenhe. */
  triggerFileTreeRefresh(): Promise<void>;
  pathExists(path: string): Promise<boolean>;
  closeProject(): Promise<{ success: boolean; error?: string }>;
  openProject(spfPath: string): Promise<{ success?: boolean; message?: string; projectData?: Record<string, unknown>; data?: Record<string, unknown> } | null>;
  getProjectInfo(projectPath: string): Promise<unknown>;
  /** O seletor nativo de .spf. */
  showOpenDialog(): Promise<{ canceled: boolean; filePaths: string[] }>;
  openFolder(path: string): Promise<unknown>;
  onSimulateOpenProject(cb: (result: { canceled: boolean; filePaths: string[] }) => void): void;
  onOpenLooseFile?(cb: (data: { filePath?: string }) => void): void;
  onOpenFileAt(cb: (data: { filePath: string; line?: number; column?: number }) => void): void;
  onOpenWave?(cb: (data: { vcdPath: string; modulo?: string; sinais?: string[] }) => void): void;
  /** Cria a pasta e o .spf de um projeto novo. O main ignora o terceiro argumento. */
  createProjectStructure(projectPath: string, spfPath: string, name?: string): Promise<{ success?: boolean; message?: string } | null>;
  /** Seletor de pasta; `null` quando a pessoa cancela. */
  selectDirectory(opts?: { defaultPath?: string }): Promise<string | null>;
  listRecentProjects?(): Promise<string[] | null>;
  createBackup?(folderPath: string): Promise<{ success?: boolean; message?: string } | null>;
  /** O que acompanha um relato de problema (main/ipc/bug_report.ts). */
  bugReportDiagnostico?(): Promise<DiagnosticoDoRelato | null>;
  bugReportEnviar?(texto: Record<string, unknown>): Promise<{ ok: boolean; erro?: string; esperar?: number; [k: string]: unknown }>;
  renameProject?(newName: string): Promise<{ success?: boolean; message?: string; failedStep?: string; steps?: Array<Record<string, unknown>>; newSpfPath?: string; newName?: string; oldName?: string; [k: string]: unknown } | null>;
  watchDirectory(path: string | null): Promise<unknown>;
  stopWatchingDirectory(path: string): Promise<unknown>;
  /** A pasta vigiada sumiu do disco (uma vez por desaparecimento). */
  onDirectoryGone?(cb: (directoryPath: string) => void): void;
  onDirectoryWatcherError?(cb: (directoryPath: string, error: unknown) => void): void;
  /** Os processadores do projeto, como o .spf os lista (nome, ou objeto com config). */
  /** O caminho em disco de um File arrastado para dentro do app (webUtils). */
  getPathForFile(file: File): string;
  getAvailableProcessors(projectPath: string): Promise<Array<string | { name?: string; [k: string]: unknown }> | null>;
  deleteProcessor(name: string): Promise<{ success?: boolean; message?: string; [k: string]: unknown } | null>;
  renameProcessor?(oldName: string, newName: string): Promise<{ success?: boolean; message?: string; oldName?: string; newName?: string; oldDir?: string; newDir?: string; [k: string]: unknown } | null>;
  /** O main avisa que o botao do Processor Hub pode habilitar. */
  onProcessorHubState?(cb: (...args: unknown[]) => void): void;
  /** O main avisa que a lista de processadores do projeto mudou. */
  onProcessorsUpdated?(cb: (data: { projectPath: string }) => void): void;
  /** Pasta do usuario; a lista de recentes a resolve uma vez e encurta caminhos com ela. */
  getHomePath(): Promise<string>;
  /** Manda a pasta do projeto que esta janela acabou de fechar para a Lixeira. */
  trashProject(spfPath: string): Promise<{ success: boolean, message?: string }>;
  getPythonStatus(): Promise<PythonStatus>;
  execSpec(req: { spec: unknown; baseSpec: unknown }): Promise<ExecSpecResult>;
  execSpecStreamed(req: { spec: unknown; baseSpec: unknown }): Promise<ExecSpecResult>;
  runLogGravar?(projeto: string, exec: import('../compilation/run_log.js').Execucao): Promise<unknown>;
  runLogListar?(projeto: string): Promise<{ execucoes?: import('../compilation/run_log.js').ResumoDeExecucao[] } | null>;
  runLogLer?(projeto: string | null | undefined, id: string | null): Promise<{ ok: boolean; execucao: import('../compilation/run_history.js').ExecucaoGravada } | null>;
  onFileChanged(cb: (filePath: string) => void): void;
  /** O vigia de um arquivo caiu no main (canal file-watcher-error). */
  onFileWatcherError(cb: (filePath: string, error: unknown) => void): void;
  /** Vigia um arquivo no main (chokidar); devolve o id do vigia. */
  watchFile(filePath: string): Promise<string | null>;
  /** Para o vigia pelo id (ou pelo caminho). */
  stopWatchingFile(watcherIdOrPath: string): Promise<unknown>;
  componentesListar?(): Promise<{ componentes?: Array<{ nome: string; instalado: boolean; requerParaCompilar?: boolean; downloadMB: number }> } | null>;
  prismCompileWithPaths(paths: unknown): Promise<{ success: boolean; message?: string; [k: string]: unknown }>;
  cancelVvpProcess(): Promise<{ success?: boolean } | null>;
  onProcessorCreated?(cb: (data: unknown) => void): void;
  onDirectoryChanged(cb: (directoryPath: string, files: unknown) => void): void;
  /** Mensagem do processo principal para um terminal (canal terminal-log). */
  onTerminalLog(cb: (event: unknown, terminal: string, message: string, type?: string) => void): void;
  /** O dialogo nativo de salvar (main/ipc/files.js), com as opcoes do Electron. */
  showSaveDialog(opts: Record<string, unknown>): Promise<{ canceled?: boolean; filePath?: string } | null | undefined>;
  /** O shell interativo da aba TCMD (main/ipc/shell.js): um PTY por id de sessao. */
  shellStart(opts: { id: string; cwd?: string; cols?: number; rows?: number }):
    Promise<{ ok: boolean; error?: string } | null | undefined>;
  shellInput(id: string, data: string): Promise<unknown>;
  shellResize?(id: string, cols: number, rows: number): Promise<unknown>;
  shellKill(id: string): Promise<unknown>;
  /** O PTY mandou texto; devolve quem desliga o ouvinte. */
  onShellData(cb: (payload: { id: string; data: string }) => void): () => void;
  /** O shell terminou; devolve quem desliga o ouvinte. */
  onShellExit(cb: (payload: { id: string; code?: number | null }) => void): () => void;
  /** As flags que o override de um passo nao pode tocar (main/compilation/protected_flags). */
  getProtectedFlags(step?: string): Promise<unknown>;
  /** Abre uma vaga em aurora-preview:// para a previa de um HTML (main/ipc/preview.ts). */
  previewRegister(filePath: string, content?: string): Promise<{ id?: string; url?: string } | null | undefined>;
  /** Fecha a vaga da previa. */
  previewUnregister(id: string): Promise<unknown>;
  /** Os binarios que o executor de specs aceita rodar. */
  listAllowedBinaries(): Promise<unknown>;
}

/** Subset do window.gitAPI do preload (main/ipc/git.ts) que os .ts ja usam. */
interface AuroraGitAPI {
  status(opts?: unknown): Promise<{ ok?: boolean; isRepo?: boolean; files?: Array<{ path?: string; index?: string; working?: string }> } | null>;
  ignored?(opts?: unknown): Promise<{ ok?: boolean; isRepo?: boolean; paths?: string[] } | null>;
}

/** Subset do window.aiAPI do preload (main/ipc/ai.js) que os .ts ja usam: as conversas gravadas. */
interface AuroraAiAPI {
  /** Os provedores de API conhecidos, com o modelo de cada um. */
  listProviders(): Promise<{ providers?: Array<{ name: string; model?: string; defaultModel?: string }> } | null | undefined>;
  /** Quais provedores de API tem chave guardada. */
  getKeyStatus(): Promise<{ configured?: Record<string, boolean> } | null | undefined>;
  /** Assina os pacotes do stream do chat; devolve quem desassina. */
  onChatEvent(cb: (ev: import('../ai/turno_do_chat.js').PacoteDoStream) => void): () => void;
  /** Abre o turno; o trabalho chega depois, pacote a pacote, no onChatEvent. */
  startChat(payload: Record<string, unknown>): Promise<{ ok?: boolean; error?: string } | null | undefined>;
  /** Um id novo para a conversa que esta comecando. */
  newConversationId?(): Promise<{ id?: string } | null | undefined>;
  /** Interrompe o turno de uma sessao; o 'aborted' chega depois pelo stream. */
  abortChat(sessionId: string): Promise<unknown>;
  /** Entrega uma mensagem ao turno vivo (so o motor do Agent SDK tem o canal). */
  pushChatMessage?(sessionId: string, text: string): Promise<{ ok?: boolean; data?: { accepted?: boolean } } | null | undefined>;
  /** Grava o modelo de um provedor de API; responde o modelo que valeu. */
  setModel?(provider: string, model: string): Promise<{ ok?: boolean; model?: string } | null | undefined>;
  listConversations?(): Promise<{ chats?: import('../ai/chat_history.js').ConversaListada[] } | null | undefined>;
  /** A conversa inteira, ou null quando nao existe. */
  readConversation(id: string): Promise<ConversaGravada | null>;
  saveConversation?(chat: ConversaGravada): Promise<unknown>;
  renameConversation(id: string, title: string): Promise<unknown>;
  deleteConversation(id: string): Promise<unknown>;
  /** O manifesto das ferramentas (main/ai/tools.ts), como dados. */
  getToolManifest?(): Promise<{ tools?: import('../ai/tool_runner.js').DefDoManifesto[] } | null | undefined>;
  /** Assina os pedidos de ferramenta do main (tool_bridge); devolve quem desassina. */
  onToolExec?(cb: (pedido: import('../ai/tool_runner.js').PedidoDeFerramenta) => void): () => void;
  /** Responde um pedido de ferramenta pelo id. */
  sendToolResult?(requestId: string, result: unknown): void;
}

/** Uma conversa como main/ai/conversations.js a grava e le. */
interface ConversaGravada {
  id: string;
  title?: string;
  provider?: string | null;
  model?: string | null;
  createdAt?: number;
  messages?: import('../ai/chat_history.js').MensagemDoChat[];
  cumulativeTokens?: number;
}

declare global {
  /** O pedaco do TerminalManager (js/terminal/terminal_module.js) que os .ts usam. */
  interface AuroraTerminalManager {
    appendToTerminal?(terminalId: string, texto: string, tipo?: string): unknown;
    clearTerminal?(terminalId: string): unknown;
    clearTerminalImmediate?(terminalId: string): unknown;
    clearHardwareProgress?(): unknown;
  }
  /** Result of a CommandSpec execution in the main process. */
  interface ExecSpecResult {
    code: number;
    stdout?: string;
    stderr?: string;
    pid?: number;
  }
  interface Window {
    electronAPI: AuroraElectronAPI;
    /** Absolute path of the current project dir (per-processor compile root). */
    currentProjectPath?: string | null;
    /** Os modelos do Monaco compartilhados entre os paineis (js/editor/shared_models.js). */
    SharedModelRegistry?: {
      getModel(filePath: string): import('monaco-editor').editor.ITextModel | undefined;
      has(filePath: string): boolean;
      isDirty(filePath: string): boolean;
      markSaved(filePath: string): void;
      release(filePath: string): void;
    };
    /** O gerenciador dos editores do painel principal (js/editor/monaco_editor.js). */
    EditorManager?: typeof import('../editor/monaco_editor.js').EditorManager;
    /** Espelho do ProjectStore para quem ainda nao o importa (js/project/project_store.ts). */
    ProjectStore?: typeof import('../project/project_store.js').ProjectStore;
    gitAPI?: AuroraGitAPI;
    aiAPI?: AuroraAiAPI;
    /** O cartao de "nenhum projeto" na arvore (js/tree/file_tree_manager.ts). */
    renderTreeEmptyState?: () => void;
    /** Os paineis do editor dividido (js/editor/split_editor.ts), cada um com as suas abas. */
    SplitEditorManager?: {
      panes?: Array<{
        tabs?: Map<string, { editor?: unknown; editorDiv?: HTMLElement }>;
        paneIndex?: number;
        activeFile?: string | null;
        element?: HTMLElement;
        openFile(filePath: string, content: string): Promise<unknown>;
        _activateFile(filePath: string): unknown;
        _closeFile?(filePath: string): Promise<unknown>;
      }>;
      focusedPane?: number;
      /** Passa o foco para o painel (0 e o principal). */
      setFocus?(paneIndex: number): unknown;
      /** O arquivo do painel em foco, se houver um dividido em foco. */
      getFocusedFile?(): string | null;
      /** Uma aba da AURORA esta sendo arrastada (js/tabs/tab_drag.ts), e de qual painel ela saiu. */
      _dragActive?: boolean;
      _dragSourcePane?: number | null;
      closePane?(paneIndex: number | undefined): unknown;
      refreshLayout?(): unknown;
      openInFocusedPane(filePath: string, content: string, opcoes?: { preview?: boolean }): Promise<unknown>;
      /** Abre um painel novo com o arquivo em foco e passa o foco para ele. */
      createSplit?(): Promise<unknown>;
    };
    /** A arvore de projeto (js/project/file_mode.js). */
    projectTreeManager?: {
      reset?(): unknown;
      activateTree?(): Promise<unknown>;
      refreshEditorFocusHighlight?(): unknown;
      missingFiles?: import('../project/arquivos_faltando.js').ArquivoFaltando[];
      createNewCocotbFile?(): unknown;
      createGitignore?(): unknown;
      refreshTree?(): unknown;
      /** Os arquivos que a visao Verilog lista; a IA acha por eles um nome citado na resposta. */
      verilogFiles?: import('../ai/file_ref.js').ArquivoDaArvore[];
    };
    /** O controlador das duas visoes da arvore (js/tree/file_tree_view_controller.ts); lido por window para nao fechar ciclo. */
    fileTreeViewController?: { showFileMode?(): unknown; getActiveView?(): string; getHierarchyData?(): unknown; setHierarchyData?(dados: unknown): void };
    /** O ouvinte do destaque da vista hierarquica ja foi ligado (compilation_module.ts). */
    __hierarchyFocusWired?: boolean;
    /** As subarvores da arvore de arquivos (js/tree/tree_view.ts). */
    treeView?: { getContainer?(nome: string): HTMLElement | null };
    /** As operacoes da visao de pastas (js/tree/standard_tree_crud.ts), para o roteador do botao direito. */
    standardTreeCrud?: { showMenu?(event: MouseEvent): unknown };
    /** O inicializador do app (js/app/app_initializer.js): lembra o ultimo projeto. */
    appInitializer?: { saveCurrentProject?(spfPath: string): unknown };
    /** O gerenciador de projeto do renderer (js/project/project_manager.js). */
    projectManager?: { loadProject?(spfPath: string): Promise<unknown> };
    /** A lista de recentes da tela inicial (js/project/recent_projects.js). */
    recentProjectsManager?: { removeProject?(spfPath: string): unknown; addProject?(spfPath: string): unknown };
    /** O aviso no canto (js/ui/notification.js). */
    showNotification?: (mensagem: string, tipo?: string, duracaoMs?: number, titulo?: string) => unknown;
    /** O idioma da interface (js/i18n): ler e trocar. */
    getLocale?: () => string | null;
    setLocale?: (locale: string) => Promise<unknown>;
    /** O painel de IA (js/ui/ai_assistant_manager.ts), no que a AuroraAPI pede a ele (ui_ns.ts e ai_ns.ts). */
    aiAssistantManager?: {
      ensureOpen(): unknown;
      showAskUserQuestionInline?(p: { question: string; options: unknown[]; multiSelect: boolean }): Promise<unknown>;
      askAboutSelection?(p: Record<string, unknown>): unknown;
      runInBackground?(p: Record<string, unknown>): { ok?: boolean; data?: unknown; error?: string } | null | undefined;
    };
    /** O seletor de .gtkw (js/wave/gtkw_picker.js); a barra so pede para re-sincronizar. */
    gtkwPickerManager?: { refresh?: () => unknown };
    /** De js/compilation/botoes_da_barra.ts, so para o E2E que as chama de dentro da pagina. */
    syncCmmcompEnabled?: () => void;
    syncToolbarEnabledState?: () => Promise<void>;
    /** O TerminalManager do renderer (renderer.js), criado sob demanda. */
    globalTerminalManager?: AuroraTerminalManager;
    initializeGlobalTerminalManager?: () => AuroraTerminalManager | null;
    /** O ultimo CompilationModule criado; o fluxo acha o terminal por ele em ultimo caso. */
    _latestCompilationModule?: { terminalManager?: AuroraTerminalManager; lastCompiledCmmPath?: string | null };
    /** O gerenciador de compilacao (js/compilation/compilation_module.js): lembra o ultimo .cmm compilado. */
    compilationManager?: { lastCompiledCmmPath?: string | null };
    /** Abre as Configuracoes numa aba (js/ui/settings); o terminal chama com 'componentes'. */
    auroraAbrirConfiguracoes?: (aba: string) => unknown;
    /** A AuroraAPI montada (js/api/aurora_api.ts); o tipo vem da propria montagem. */
    AuroraAPI?: import('../api/aurora_api.js').AuroraAPI;
    /** O TabManager exposto em window (renderer.js); o PRISM em aba abre por ele. */
    TabManager?: {
      openPrismTab?(resultado: unknown): unknown;
      addTab?(filePath: string, content: string, opcoes?: { preview?: boolean; revealPosition?: { line: number; column: number } }): unknown;
      /** O arquivo em foco no editor. */
      getEditingFilePath?(): string;
      /** A classe do icone da aba de um arquivo, pelo nome. */
      getFileIcon?(nome: string): string;
    };
    /** Abre o painel de problemas (js/terminal/problems_panel.ts). */
    openProblemsPanel?: () => void;
    /** O terminal da aba TCMD (js/terminal/shell_terminal.ts), para a arvore e a API. */
    shellTerminal?: {
      openAt(dirPath: string): Promise<void>;
      limpar(): void;
      runCommand(command: unknown, opts?: { execute?: boolean; idleMs?: number; maxMs?: number }): Promise<unknown>;
    };
    /** A arvore de pastas (js/tree/standard_tree_render.ts); o link de pasta do terminal a revela. */
    standardTreeRenderer?: { revealFolder?(pasta: string): unknown };
    /** Reabre o painel de terminais recolhido (js/ui). */
    abrirTerminal?: () => void;
    /** A instancia do js/tree/git_decorations.ts, para os testes e o console. */
    gitDecorations?: unknown;
    /** Returns the active yanc message language ('pt' | 'en'). */
    getYancLang?: () => string;
    /** i18n do renderer; os modulos usam o shim `tr()`, que cai na chave se ela nao tiver subido. */
    t?: (chave: string, params?: Record<string, unknown>) => string;
    /** Traduz os `data-i18n` de um pedaco do DOM (js/i18n). */
    i18nApplyDOM?: (el: Element) => void;
    /** De js/compilation/cancelamento.ts: o .exe morto pelo Cancelar reporta a morte como falha propria. */
    isCompilationCanceled?: () => boolean;
    /** A pagina do PRISM se publica para o preload e para os testes. */
    prismViewer?: unknown;
    /** A tabela de traducao que a pagina do PRISM carrega antes do script. */
    __prismI18n?: Record<string, unknown>;
    /** Abre o fonte no editor principal; a pagina do PRISM chama ao clicar num sinal. */
    gotosrc?: (...args: unknown[]) => void;
    /** O digitaljs traz o jQuery junto, e a pagina do PRISM o usa por ele. */
    jQuery?: unknown;
    /** O KaTeX, quando o index.html o carrega; o painel de IA renderiza a matematica com ele. */
    katex?: { renderToString(src: string, opcoes: Record<string, unknown>): string };
    /** O Monaco, carregado pelo loader da AMD antes dos modulos do editor. */
    monaco?: any;
    /** Owned by processor_list.ts. */
    availableProcessors?: string[];
    /** Set by command_overrides.ts for non-module callers. */
    CommandOverrides?: unknown;
    /** Set by command_spec.ts for non-module callers. */
    CommandSpec?: unknown;
    /** A ponte dos dialogos para quem nao e modulo. Escrita por dialog_manager.ts. */
    AuroraUI?: Record<string, unknown>;
  }
}

export {};
