/**
 * Window factories: main, splash, progress.
 *
 * The PRISM window has its own module under ipc/prism.js because it owns a
 * lot of compilation logic.
 */

import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { app, BrowserWindow, ipcMain } from 'electron';
import log from 'electron-log';
import state from './state.js';
import recents from './recents.js';
import { stopAllToolchain } from './process_registry.js';
import { acompanharJanela } from './components/notify.js';
import { loadPage, pageUrl } from './render_loader.js';
import { createRequire } from 'node:module';

const requireTarde = createRequire(__filename);


/**
 * How long after ready-to-show the splash waits for the renderer's own
 * "editor is usable" signal before handing off anyway. Under the 15 s absolute
 * safety net below; above the few seconds a cold Monaco boot really takes.
 */
const RENDERER_READY_GRACE_MS = 8000;

/**
 * Beat between the bar visually filling and the main window appearing.
 *
 * This used to be 2000 ms, and it was two seconds of nothing: `splash:filled`
 * only fires once the bar has ALREADY reached 100% on screen, and it is only
 * sent after `app:renderer-ready`, which the renderer emits after Monaco is
 * usable. So the application was sitting fully loaded behind a splash reading
 * "Ready — 100%", waiting on a timer, on every single launch.
 *
 * It is not zero either: the eye needs a moment to register that the bar
 * completed, and cutting straight from a filling bar to a maximised IDE reads
 * as a glitch rather than as an arrival. 650 ms is that moment and nothing
 * more.
 */
const SPLASH_HOLD_MS = 650;

/**
 * Whether Windows will accept a *custom* jumplist category right now.
 * `null` = not probed yet; cached for the rest of the process.
 * @type {boolean|null}
 */
let customCategoryAllowed: boolean|null = null;
let loggedCustomCategoryDenied = false;
/** Assinatura do último resultado registrado, para não repetir log idêntico. */
let ultimoJumplist = '';

/**
 * Ask Windows whether it tracks recently-opened documents before we try
 * to push a custom category at it.
 *
 * Why this exists: when "Show recently opened items in Start, Jump Lists
 * and File Explorer" is off (Settings → Personalization → Start), the
 * shell rejects custom categories outright. Electron surfaces that as a
 * `customCategoryAccessDeniedError` return, but only *after* Chromium
 * has already printed
 *
 *   ERROR:...jump_list.cc:305] Failed to append custom category
 *   'Recent Projects' to Jump List due to system privacy settings.
 *
 * to stderr from native code we can't intercept. Since rebuildJumpList
 * runs on startup, on window creation and on every project open, that
 * error scrolled past three times before the splash even cleared, and
 * read like a crash while being a user preference we must respect.
 *
 * So we ask first and skip the category when the answer is no. Two keys
 * matter: the per-user toggle (Start_TrackDocs) and the group-policy
 * override (NoRecentDocsHistory), the latter being the one likely to
 * appear on managed lab machines.
 *
 * Fails *open*: any error reading the registry returns true and we let
 * setJumpList decide, which is the pre-existing behaviour.
 *
 */
function probeRecentDocsTracking(): boolean {
  /** @param key @param {string} value */
  const readDword = (key: string, value: string) => {
    const out = execFileSync('reg', ['query', key, '/v', value], {
      encoding: 'utf8',
      windowsHide: true,
      timeout: 2000,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    const m = out.match(/REG_DWORD\s+0x([0-9a-f]+)/i);
    return m ? parseInt(m[1], 16) : null;
  };

  // Group policy wins over the user toggle when present.
  try {
    const policy = readDword(
      'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer',
      'NoRecentDocsHistory',
    );
    if (policy === 1) return false;
  } catch (_e) { /* key absent — no policy set, fall through */ }

  try {
    const track = readDword(
      'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced',
      'Start_TrackDocs',
    );
    // Absent means "never touched it", and the Windows default is on.
    return track !== 0;
  } catch (_e) {
    return true;
  }
}

/**
 * (Re)build the Windows taskbar jumplist for SAPHO.
 *
 * Layout (top → bottom, as Windows renders it):
 *   - Custom category "Recent Projects", up to 5 most-recent .spf
 *     files, each launching SAPHO and opening the project.
 *   - Tasks, single "New SAPHO Window" entry that re-launches the app.
 *
 * Two important pieces:
 *
 * 1. We do NOT use the Windows-managed `frequent`/`recent` categories.
 *    Those pull from the shell's recent-documents list, which carries
 *    "Electron" leftovers from earlier dev runs (before AppUserModelID
 *    was nailed down). Owning the list in main keeps the jumplist
 *    clean.
 *
 * 2. In dev (`npm start`), `process.execPath` is `electron.exe` and
 *    just running it produces a blank Electron prompt. So when we're
 *    not packaged we hand the app path through as the first argv to
 *    electron.exe, that's exactly what `electron .` does manually, and
 *    it gets a real SAPHO window. Packaged builds skip the app-path
 *    arg because SAPHO.exe already knows where the bundle lives.
 */
function rebuildJumpList() {
  if (process.platform !== 'win32') return;

  try {
    const exe = process.execPath;
    const iconPath = path.join(app.getAppPath(), 'assets', 'icons', 'sapho_aurora_icon.ico');
    const isPackaged = app.isPackaged;
    const appPath = app.getAppPath();
    // Quoted so spaces in the app path survive Windows arg parsing.
    const baseArgs = isPackaged ? '' : `"${appPath}"`;
    const joinArgs = (...extra: string[]) => [baseArgs, ...extra].filter(Boolean).join(' ');

    // Recent projects, pruned to entries that still exist on disk. Max
    // 5 so the jumplist stays scannable on a single glance, Windows
    // would happily render 10 but it pushes "New SAPHO Window" off the
    // visible area.
    const recentSpfs = recents.prune().slice(0, 5);
    const recentItems = recentSpfs.map((spf): Electron.JumpListItem => ({
      type: 'task',
      title: path.basename(spf, '.spf'),
      description: spf,
      program: exe,
      args: joinArgs(`"${spf}"`),
      iconPath,
      iconIndex: 0,
    }));

    const tasksCategory: Electron.JumpListCategory = {
      type: 'tasks',
      items: [
        {
          type: 'task',
          title: 'New SAPHO Window',
          description: 'Open a new SAPHO window',
          program: exe,
          args: joinArgs('--new-window'),
          iconPath,
          iconIndex: 0,
        },
      ],
    };

    if (customCategoryAllowed === null) customCategoryAllowed = probeRecentDocsTracking();

    const categories: Electron.JumpListCategory[] = [];
    if (recentItems.length > 0 && customCategoryAllowed) {
      categories.push({
        type: 'custom',
        name: 'Recent Projects',
        items: recentItems,
      });
    }
    categories.push(tasksCategory);

    if (!customCategoryAllowed && !loggedCustomCategoryDenied) {
      loggedCustomCategoryDenied = true;
      log.info(
        'jumplist: "Recent Projects" omitted — Windows is not tracking recently-opened '
        + 'items. Tasks still render. To get recents back, enable Settings → '
        + 'Personalization → Start → "Show recently opened items in Start, Jump Lists '
        + 'and File Explorer".',
      );
    }

    // setJumpList returns a string status on Windows: 'ok' on success,
    // anything else (e.g. 'invalidSeparatorError', 'fileTypeRegistrationError',
    // 'customCategoryAccessDeniedError') signals which item Windows
    // rejected. Surface that in the log so a future "my jumplist is
    // empty" debugging session lands on the actual reason instead of
    // a silent miss.
    let status = app.setJumpList(categories);

    // Second net: the probe can be wrong (setting flipped mid-session, or
    // a policy path we don't read). Windows rejects the *whole* call in
    // that case, so retry with Tasks only, otherwise the jumplist would
    // be left empty, and remember, so no later rebuild tries again.
    if (status === 'customCategoryAccessDeniedError') {
      customCategoryAllowed = false;
      status = app.setJumpList([tasksCategory]);
      log.info('jumplist: custom category denied by Windows; re-applied with Tasks only.');
    }

    // Só registra quando o resultado MUDA. Esta função roda no arranque, na
    // criação de cada janela e a cada projeto aberto, e o despejo completo do
    // objeto ocupava 63% do main.log (924 entradas de nove linhas). O conteúdo
    // continua disponível para depurar "minha jumplist está vazia": ele sai na
    // primeira vez e sempre que status, permissão ou contagem de recentes
    // mudarem, que são as três coisas capazes de explicar o problema.
    const assinatura = `${status || 'ok'}|${customCategoryAllowed}|${recentItems.length}`;
    if (assinatura !== ultimoJumplist) {
      ultimoJumplist = assinatura;
      log.info('jumplist set:', {
        status: status || 'ok',
        customCategoryAllowed,
        isPackaged,
        execPath: exe,
        appPath,
        recentCount: recentItems.length,
        categories: categories.map((c) => ({ type: c.type, name: c.name, items: c.items?.length ?? 0 })),
      });
    }
  } catch (e) {
    log.warn('rebuildJumpList failed:', e);
  }
}

/**
 * @param [opts] When `deferShow` is true the
 *   window stays hidden after `ready-to-show`, the splash coordinator
 *   owns the maximize/show handoff. Second-instance windows (no splash)
 *   pass nothing and show themselves.
 */
function createMainWindow(opts: { deferShow?: boolean; } = {}) {
  const { deferShow = false } = opts;
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 720,
    minHeight: 480,
    title: 'SAPHO',
    // Custom title bar, disable native chrome.
    // `frame: false` removes default frame; `thickFrame: true` keeps thick
    // borders so Aero snap, edge-resize, and animations still work on every
    // Windows version (Win7 → Win11). `titleBarStyle: 'hidden'` is a no-op
    // here but keeps macOS behaviour consistent if app ever runs there.
    frame: false,
    thickFrame: true,
    titleBarStyle: 'hidden',
    autoHideMenuBar: true,
    icon: path.join(app.getAppPath(), 'assets/icons/sapho_aurora_icon.ico'),
    webPreferences: {
      // Renderer must not have direct Node access. The preload script
      // exposes a curated `electronAPI` via contextBridge, that is the
      // only path the renderer can take to reach main-process capabilities.
      contextIsolation: true,
      // OS-level renderer sandbox. Free here: preload.js imports only 'electron'
      // (contextBridge/ipcRenderer/webUtils, all available sandboxed); every
      // fs/spawn/AI capability already lives in main behind IPC.
      sandbox: true,
      nodeIntegration: false,
      nodeIntegrationInSubFrames: false,
      // O <webview> existe por UMA razao: o PRISM numa aba. A pagina do PRISM
      // precisa do preload dela (IPC do yosys, leitura de SVG), e um iframe
      // nao recebe preload; um WebContentsView receberia, mas flutua por cima
      // de todo o HTML, inclusive modais e paleta. O guarda will-attach-webview
      // logo abaixo so deixa anexar a pagina do PRISM com o preload do PRISM,
      // que e o que mantem a superficie do tamanho de antes.
      webviewTag: true,
      preload: path.join(app.getAppPath(), 'js', 'app', 'preload.js'),
      enableWebSQL: false,
      allowRunningInsecureContent: false,
      experimentalFeatures: false,
    },
    backgroundColor: '#0A0D14',
    show: false,
  });

  // `mainWindow` e a MAIS RECENTE; o conjunto e quem sabe que existem varias.
  // Abrir a AURORA de novo cria outra janela neste mesmo processo, e por anos
  // tudo o que o main mandava para a interface foi para a ultima criada.
  state.mainWindow = mainWindow;
  requireTarde('./main_windows').registrar(mainWindow);
  // O aviso de componente em falta vai para a janela usada por ultimo.
  acompanharJanela(mainWindow);

  // So a pagina do PRISM, so com o preload do PRISM, e sempre isolada. Qualquer
  // outro <webview> que apareca no renderer e barrado aqui, antes de existir.
  const prismPreload = path.join(app.getAppPath(), 'js', 'app', 'preload_prism.js');
  mainWindow.webContents.on('will-attach-webview', (event, webPreferences, params) => {
    const src = String(params.src || '');
    const preload = String(webPreferences.preload || params.preload || '');
    // A URL inteira, pela mesma regra dev/dist da janela: so o sufixo deixava
    // qualquer https://x/html/prism/prism.html receber o preload do PRISM.
    const esperado = pageUrl('html/prism/prism.html');
    const paginaCerta = esperado.ok && src.split(/[?#]/)[0].toLowerCase() === esperado.url.toLowerCase();
    const preloadCerto = preload.replace(/^file:\/\/\/?/, '').replace(/\//g, path.sep).toLowerCase()
      === prismPreload.toLowerCase();
    if (!paginaCerta || !preloadCerto) {
      log.warn(`[webview] anexo barrado: src=${src} preload=${preload}`);
      event.preventDefault();
      return;
    }
    webPreferences.contextIsolation = true;
    webPreferences.sandbox = true;
    webPreferences.nodeIntegration = false;
    webPreferences.nodeIntegrationInSubFrames = false;
    webPreferences.preload = prismPreload;
  });

  // A pagina do PRISM na aba tem webContents proprio, e do renderer principal
  // nao da para alcanca-lo por IPC. Guardado aqui, os comandos da AuroraAPI
  // (main/ipc/prism.js) acham a pagina nos dois modos, aba e janela.
  // Chaveado pela janela ANFITRIA: era um lugar so, e a segunda janela que
  // abrisse a aba do PRISM roubava a da primeira, entao um comando da
  // AuroraAPI feito numa ia parar na pagina da outra.
  mainWindow.webContents.on('did-attach-webview', (_event, contents) => {
    const anfitria = mainWindow.webContents.id;
    state.prismTabContents.set(anfitria, contents);
    contents.once('destroyed', () => {
      if (state.prismTabContents.get(anfitria) === contents) {
        state.prismTabContents.delete(anfitria);
      }
    });
  });

  loadPage(mainWindow, 'index.html');

  // Navigation lockdown. Aurora is a single-page file:// shell: the top frame
  // is only ever index.html, and links that should open externally go through
  // shell.openExternal (ipc 'open-external'). So deny window.open entirely and
  // cancel any in-frame navigation, a stray <a target=_blank>, a dragged URL,
  // or a compromised renderer trying to load remote content all get blocked.
  // (programmatic loadFile/loadURL above does NOT trigger 'will-navigate'.)
  mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  mainWindow.webContents.on('will-navigate', (event) => event.preventDefault());

  // Ctrl+W nao pode chegar ao acelerador nativo.
  //
  // Sem menu de aplicacao proprio, o Electron instala o menu padrao, e nele
  // Ctrl+W e "fechar janela". No caminho comum isso nao aparece porque o
  // atalho e tratado no renderer, que chama preventDefault e mata o
  // acelerador junto. Mas a aba do Surfer e um <iframe> de outra origem: com o
  // foco dentro dele, o keydown pertence ao documento do iframe, o ouvinte do
  // renderer nunca roda, ninguem chama preventDefault, e o acelerador fecha a
  // AURORA inteira em vez de fechar a aba.
  //
  // O `before-input-event` roda antes de o keydown ser despachado para a
  // pagina e, segundo o contrato do Electron, o preventDefault dele impede
  // TAMBEM os atalhos de menu. Entao aqui a tecla e sempre interceptada e
  // sempre reenviada ao renderer, que continua sendo o unico dono do que
  // Ctrl+W significa (o atalho e configuravel). Um caminho so, valha o foco
  // onde valer: nada de tratar no renderer quando o foco esta no editor e
  // aqui quando esta no iframe, que dobraria a acao no primeiro caso.
  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    if (input.alt || !(input.control || input.meta)) return;
    if (String(input.key || '').toLowerCase() !== 'w') return;
    event.preventDefault();
    if (mainWindow.isDestroyed()) return;
    mainWindow.webContents.send('aurora:tecla', {
      key: 'W',
      ctrlKey: !!input.control,
      metaKey: !!input.meta,
      shiftKey: !!input.shift,
      altKey: false,
    });
  });

  // Notify renderer of maximize/restore state so the [□] / [❐] icon updates.
  const sendWindowState = () => {
    if (mainWindow.isDestroyed() || !mainWindow.webContents) return;
    try {
      mainWindow.webContents.send('window-state', {
        isMaximized: mainWindow.isMaximized(),
        isFullScreen: mainWindow.isFullScreen(),
      });
    } catch (_) {
      /* no-op */
    }
  };
  mainWindow.on('maximize', sendWindowState);
  mainWindow.on('unmaximize', sendWindowState);
  mainWindow.on('enter-full-screen', sendWindowState);
  mainWindow.on('leave-full-screen', sendWindowState);
  mainWindow.webContents.on('did-finish-load', sendWindowState);

  // Arquivo passado na linha de comando (duplo clique numa associacao do
  // Windows): .spf abre o projeto inteiro; .cmm e .v abrem soltos no editor,
  // sem projeto, porque um fonte avulso nao tem .spf para carregar junto.
  mainWindow.webContents.on('did-finish-load', () => {
    if (!state.fileToOpen) return;
    if (/\.spf$/i.test(state.fileToOpen)) {
      mainWindow.webContents.send('open-spf-file', { filePaths: [state.fileToOpen] });
    } else {
      mainWindow.webContents.send('aurora:open-loose-file', { filePath: state.fileToOpen });
    }
  });

  // Orphan reaper (ownership-based, NOT time-based). A Claude Code / Codex turn
  // streams its events to THIS renderer document. If the document goes away, a
  // reload (Ctrl+R in dev), a navigation, or a renderer crash, every in-flight
  // AI turn is abandoned: nobody will ever consume its events or abort it, so the
  // CLI subprocess would linger as a zombie child of the still-alive app and pile
  // up across the session. Reap them the instant the document is replaced. This
  // is the correct anti-orphan signal precisely because it is about OWNERSHIP, not
  // elapsed time, a long-but-healthy agentic turn (big refactor, slow compiles)
  // keeps running untouched as long as its panel is alive.
  // So as sessoes DESTA janela: o killAll sem filtro derrubava a IA de todas
  // as janelas quando qualquer uma recarregava.
  const reapAbandonedAi = (why: string) => {
    const dono = mainWindow.webContents.id;
    try { requireTarde('./ai/claude_code').killAll(dono); } catch (_) { /* not loaded */ }
    try { requireTarde('./ai/codex_cli').killAll(dono); } catch (_) { /* not loaded */ }
    log.info(`[windows] reaped abandoned AI turns of window ${dono} (${why})`);
  };
  mainWindow.webContents.on('did-start-navigation', (_e, _url, isInPlace, isMainFrame) => {
    // Only a real top-level document load wipes the renderer's JS state; skip
    // same-document (anchor) navigations and sub-frames. On the very FIRST load
    // there are no sessions yet, so this is a harmless no-op.
    if (isMainFrame && !isInPlace) reapAbandonedAi('renderer navigation/reload');
  });
  mainWindow.webContents.on('render-process-gone', () => reapAbandonedAi('renderer process gone'));

  // Register the sapho: protocol and .spf extension on Windows.
  // AppUserModelID + initial jumplist are set in main.js / on
  // app-ready, too early for createMainWindow to be involved.
  if (process.platform === 'win32') {
    app.setAsDefaultProtocolClient('sapho');
    // Rebuild on every window creation in case the recents list
    // changed since the initial render. Cheap; setJumpList is
    // a one-shot system call.
    rebuildJumpList();
  }

  // Closing the main interface must tear down everything Aurora launched in
  // the background. When this is the LAST main window, stop every toolchain
  // child (compiles, simulations, yosys/PRISM, gtkwave, cocotb) plus any
  // in-flight AI (gemini) stream, then close the auxiliary PRISM window so the
  // app actually proceeds to quit, window-all-closed → before-quit then runs
  // the awaited, authoritative cleanup. Without this, PRISM (or a running
  // yosys/compile) keeps the process, and itself, alive after the user
  // closed the IDE.
  //
  // `closed`, e nao `close` (#245). O `close` dispara ANTES do beforeunload da
  // pagina, e e no beforeunload que a guarda de arquivos nao salvos
  // (js/tabs/guarda_de_fechamento.ts) pergunta. No `close`, um X seguido de
  // Cancelar no dialogo deixava a janela aberta com a compilacao, a simulacao
  // e o GTKWave ja mortos. O `closed` so dispara quando a janela fechou mesmo.
  mainWindow.on('closed', () => {
    if (state.isQuitting) return;
    const aux = new Set([state.prismWindow, state.splashWindow, state.updateWindow]);
    const anotherInterfaceOpen = BrowserWindow.getAllWindows().some(
      (w) => w !== mainWindow && !w.isDestroyed() && !aux.has(w),
    );
    if (anotherInterfaceOpen) return; // another main window is still working — leave its jobs alone
    stopAllToolchain().catch(() => { /* best-effort; before-quit re-runs it */ });
    if (state.prismWindow && !state.prismWindow.isDestroyed()) state.prismWindow.close();
  });

  // NOTE: the authoritative Temp wipe + toolchain teardown live in
  // lifecycle.js's single before-quit handler. A second before-quit here used
  // to fs.rm the SAME Temp/ folder concurrently, two recursive deletes racing
  // on one directory (EBUSY → maxRetries backoff), pure added close latency for
  // no benefit. Removed; lifecycle.js owns it.

  mainWindow.once('ready-to-show', () => {
    // Under the splash flow the coordinator owns the maximize/show
    // handoff (so the splash can fade out cleanly first). Standalone
    // windows show themselves.
    if (!deferShow) {
      mainWindow.maximize();
      mainWindow.show();
    }
    setTimeout(() => {
      const updater = requireTarde('./updater');
      updater.initializeUpdateSystem();
    }, 2000);
  });

  return mainWindow;
}

/**
 * Splash with *real* progress: the bar advances as the main window
 * crosses genuine boot milestones (window created → dom-ready →
 * resources loaded → renderer ready), not on a fixed timer.
 *
 * Flow:
 *   1. splash loads → create main window hidden (`deferShow`)
 *   2. main window's webContents events drive `splash:progress`
 *   3. renderer signals `app:renderer-ready` once Monaco/UI booted
 *   4. once the bar visually fills, coordinator holds SPLASH_HOLD_MS, then
 *      main window and closes the splash outright (no fade)
 *
 * A 15s safety cap forces the handoff if some milestone never fires.
 */
function createSplashScreen() {
  const splashWindow = new BrowserWindow({
    width: 720,
    height: 480,
    minWidth: 720,
    minHeight: 480,
    resizable: false,
    icon: path.join(app.getAppPath(), 'assets/icons/sapho_aurora_icon.ico'),
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    backgroundColor: '#00000000',
    center: true,
    webPreferences: {
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      preload: path.join(app.getAppPath(), 'js', 'app', 'preload_splash.js'),
    },
  });
  state.splashWindow = splashWindow;

  let mainWindow: BrowserWindow|null = null;
  let handedOff = false;

  /** @param percent @param {string} phase */
  const progress = (percent: number, phase: string) => {
    if (splashWindow && !splashWindow.isDestroyed()) {
      splashWindow.webContents.send('splash:progress', { percent, phase });
    }
  };

  let revealed = false;

  /**
   * Reveal the main window and dismiss the splash. No fade-out: AURORA is
   * shown and the splash is closed outright, back to back, so there is no
   * empty-desktop flash between them.
   */
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.maximize();
      mainWindow.show();
    }
    if (splashWindow && !splashWindow.isDestroyed()) splashWindow.close();
    state.splashWindow = null;
  };

  // `handoff` only drives the bar to 100%, the main window must NOT
  // appear until the splash bar has *visually* filled. The splash
  // reports back via `splash:filled`; only then do we hold the beat and reveal.
  const handoff = () => {
    if (handedOff) return;
    handedOff = true;
    progress(100, 'ready');
  };

  ipcMain.once('splash:filled', () => {
    setTimeout(reveal, SPLASH_HOLD_MS);
  });

  // Renderer reports it finished booting (Monaco + UI). `.once` so a
  // later second-instance window's signal can't re-trigger the handoff.
  ipcMain.once('app:renderer-ready', () => {
    progress(96, 'editor');
    handoff();
  });

  splashWindow.webContents.once('did-finish-load', () => {
    progress(10, 'boot');

    mainWindow = createMainWindow({ deferShow: true });
    progress(24, 'window');
    progress(36, 'loading'); // loadFile already kicked off inside the factory

    const wc = mainWindow.webContents;
    wc.once('dom-ready',       () => progress(56, 'dom'));
    wc.once('did-finish-load', () => progress(80, 'resources'));
    mainWindow.once('ready-to-show', () => {
      progress(90, 'editor');
      // `app:renderer-ready` now arrives only after EditorManager.ready, i.e.
      // once Monaco is really usable, and on a cold machine that can take a
      // few seconds past ready-to-show. This fallback exists for a renderer
      // that never signals (an early script error); it must not fire on a
      // healthy slow boot, or the window appears with the editor still
      // loading, the "tab opens, editor does not" symptom.
      setTimeout(handoff, RENDERER_READY_GRACE_MS);
    });
  });

  // Absolute safety net, if a milestone or the splash's `splash:filled`
  // signal never fires, force the reveal so the user is never stuck.
  setTimeout(() => {
    handoff();
    reveal();
  }, 15000);

  loadPage(splashWindow, 'html/splash.html');
  return splashWindow;
}

/**
 * The single update window. It carries the whole flow through three
 * states, "available" (changelog + download choice), "downloading"
 * (real progress bar), "downloaded" (restart-to-install), driven by
 * main/updater.js over IPC. Replaces the old separate progress window.
 */
function createUpdateWindow() {
  if (state.updateWindow && !state.updateWindow.isDestroyed()) {
    // Minimizar esconde a janela em vez de fecha-la (o download continua),
    // entao ela pode estar viva e invisivel. Sem o show, clicar no botao de
    // atualizacao da barra de status apenas focava uma janela que ninguem
    // via, e o card parecia ter sumido de vez.
    if (!state.updateWindow.isVisible()) state.updateWindow.show();
    state.updateWindow.focus();
    return state.updateWindow;
  }

  const updateWindow = new BrowserWindow({
    width: 540,
    height: 660,
    resizable: false,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: false,
    backgroundColor: '#00000000',
    center: true,
    show: false,
    icon: path.join(app.getAppPath(), 'assets/icons/sapho_aurora_icon.ico'),
    webPreferences: {
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      preload: path.join(app.getAppPath(), 'js', 'app', 'preload_update.js'),
    },
  });
  state.updateWindow = updateWindow;

  loadPage(updateWindow, 'html/update-notification.html');

  // As notas de release trazem um link por commit. Sem isto, o clique
  // navegava ESTA janela (transparente, sempre no topo, sem moldura) para o
  // github.com, e a pagina aparecia sem estilo por cima do editor. O link
  // abre no navegador pelo IPC 'update:open-external'; aqui nada navega e
  // nada abre janela nova, pelo mesmo motivo da janela principal.
  updateWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  updateWindow.webContents.on('will-navigate', (event) => event.preventDefault());

  updateWindow.once('ready-to-show', () => {
    updateWindow.show();
    updateWindow.focus();
  });

  updateWindow.on('closed', () => {
    state.updateWindow = null;
    // Sem janela nao ha o que minimizar: as notificacoes do sistema e a
    // barra de progresso da barra de tarefas se desligam junto.
    requireTarde('./update_notify').desativar();
  });

  // While a download is running the window must not be dismissed:
  // closing it would orphan the in-flight autoUpdater download.
  updateWindow.on('close', (event) => {
    if (state.downloadInProgress) {
      event.preventDefault();
      if (!updateWindow.isDestroyed()) {
        updateWindow.webContents.send('update:shake');
      }
    }
  });

  return updateWindow;
}

// Window controls used by the custom (frameless) title bar.
//
// We support multiple SAPHO windows in the same process (see
// lifecycle.js, `second-instance` creates a new window instead of just
// focusing). So every window-scoped IPC routes to the window that sent
// it (BrowserWindow.fromWebContents), not the singleton `state.mainWindow`
// which only tracks the most recently created window. Without this fix,
// minimizing/closing the second window would have acted on the first.
// Design Lab, the internal component gallery (DESIGN §11). Dev tooling, opened
// from the command palette ("Open Design Lab"). A normal framed window (OS
// controls) and a singleton so it never clutters. No preload: the gallery is a
// static page that talks to nothing.
let designLabWindow: import('electron').BrowserWindow|null = null;
function createDesignLabWindow() {
  if (designLabWindow && !designLabWindow.isDestroyed()) {
    designLabWindow.focus();
    return designLabWindow;
  }
  designLabWindow = new BrowserWindow({
    width: 1100,
    height: 820,
    title: 'Aurora Design Lab',
    backgroundColor: '#0A0D14',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false },
  });
  designLabWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  loadPage(designLabWindow, 'html/design-lab.html');
  designLabWindow.on('closed', () => { designLabWindow = null; });
  return designLabWindow;
}

function registerWindowControls() {
  const senderWin = (event: any) => {
    try {
      return BrowserWindow.fromWebContents(event.sender);
    } catch (_) {
      return null;
    }
  };

  ipcMain.on('window:minimize', (event) => {
    const w = senderWin(event) || state.mainWindow;
    if (w && !w.isDestroyed()) w.minimize();
  });

  ipcMain.on('window:maximize-toggle', (event) => {
    const w = senderWin(event) || state.mainWindow;
    if (!w || w.isDestroyed()) return;
    // If the window is in fullscreen (e.g. toggled via F11), the maximize
    // button must first drop out of fullscreen, otherwise it would toggle
    // the maximized state *underneath* the fullscreen overlay, which looks
    // like the button "does nothing". Leaving fullscreen restores the
    // previous (maximized/normal) chrome, which is what the user expects.
    // Routes by sender, so this covers both the main window and PRISM.
    if (w.isFullScreen()) {
      w.setFullScreen(false);
      return;
    }
    if (w.isMaximized()) w.unmaximize();
    else w.maximize();
  });

  ipcMain.on('window:close', (event) => {
    const w = senderWin(event) || state.mainWindow;
    if (w && !w.isDestroyed()) w.close();
  });

  ipcMain.handle('window:get-state', (event) => {
    const w = senderWin(event) || state.mainWindow;
    if (!w || w.isDestroyed()) return { isMaximized: false, isFullScreen: false };
    return { isMaximized: w.isMaximized(), isFullScreen: w.isFullScreen() };
  });

  const handleZoom = (event: any, factorChange: number) => {
    const w = senderWin(event) || state.mainWindow;
    if (!w) return;
    const webContents = w.webContents;
    const currentZoom = webContents.getZoomFactor();
    const newZoom = Math.max(0.5, Math.min(2.0, currentZoom + factorChange));
    webContents.setZoomFactor(newZoom);
  };

  ipcMain.on('zoom-in', (event) => handleZoom(event, 0.1));
  ipcMain.on('zoom-out', (event) => handleZoom(event, -0.1));
  ipcMain.on('zoom-reset', (event) => {
    const w = senderWin(event) || state.mainWindow;
    if (w) w.webContents.setZoomFactor(1.0);
  });

  ipcMain.handle('open-design-lab', () => { createDesignLabWindow(); });
}

export { createMainWindow, createSplashScreen, createUpdateWindow, registerWindowControls, rebuildJumpList };
