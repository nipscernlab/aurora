/**
 * Electron entry point.
 *
 * All real logic lives in main/. This file just wires modules together so
 * the boot order is: lifecycle → IPC handlers (incl. updater IPC) → splash.
 * The autoUpdater itself initializes lazily, ~2 s after the main window
 * shows; only the IPC handlers are registered eagerly here.
 *
 * No unit test loads this file: importing it boots the application. What it
 * does is exercised by the end-to-end suite (tests/e2e/), which launches the
 * real AURORA, so the whole file sits inside a v8 ignore fence. Logic worth a
 * unit test goes into a module under main/ and is only called from here.
 */

/* v8 ignore start */ // arranque do Electron: so os testes de tests/e2e/ o executam

import { app, crashReporter, session } from 'electron';
import log from 'electron-log';

import { configureLogger } from './main/logger.js';
configureLogger(); // before anything else so all subsequent log calls use it

// Main-process safety net. There was no crashReporter and no top-level handler,
// so a throw outside an IPC callback could take the process down (or leave it
// half-dead with toolchain children orphaned) with nothing logged. Collect
// local minidumps and log anything that escapes a handler. All best-effort —
// the safety net must never be what blocks boot.
try { crashReporter.start({ uploadToServer: false }); }
catch (_) { /* minidump collection is optional */ }
process.on('uncaughtException', (err) => { log.error('[main] uncaughtException:', err); });
process.on('unhandledRejection', (reason) => { log.error('[main] unhandledRejection:', reason); });

// ── GPU / compositor tuning ────────────────────────────────────────────────
// Command-line switches MUST be appended before the app is ready (the GPU
// process reads them at launch). These target a smooth, high-refresh UI:
//
//   • gpu-rasterization + zero-copy: rasterize tiles on the GPU and upload
//     them without a CPU copy. Cheap, broadly safe, and the biggest win for
//     scroll/paint-heavy panels (terminal, editor, wave config).
//   • force_high_performance_gpu: on a hybrid-graphics machine (laptop or
//     desktop with iGPU + discrete GPU) Chromium picks the INTEGRATED GPU for
//     its GPU process by default, and a per-context `powerPreference:
//     high-performance` (as the aurora canvas requests) does NOT reliably move
//     it. That left the heavy aurora-borealis shader on the weak iGPU, stalling
//     the welcome screen even on strong PCs with an idle discrete GPU. This
//     switch makes Chromium select the discrete GPU for the whole app.
//
// We deliberately do NOT set `disable-frame-rate-limit`. It removes Chromium's
// vsync pacing, which let the splash's per-frame requestAnimationFrame loops
// (the starfield canvas + the progress-bar easing in html/splash.html, both
// frame-count based) run unbounded on a transparent window — that saturated the
// GPU process and froze the splash and its handoff to the main window. Normal
// vsync already presents at the display's native refresh (120 Hz+), so we keep
// the high-refresh target without the hazard.
//
// Hardware acceleration itself is left ON (Electron's default) — we never call
// app.disableHardwareAcceleration(). backgroundThrottling also stays at its
// default so a minimized window doesn't keep the GPU busy.
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('enable-zero-copy');
app.commandLine.appendSwitch('force_high_performance_gpu');

// AppUserModelID must be registered as early as possible — before any
// BrowserWindow exists. Windows uses it to associate the running
// process with a stable jumplist identity, so setting it later (as we
// used to, from inside createMainWindow) meant the taskbar grouping
// was sometimes still bound to electron.exe's embedded "Electron"
// identity and the jumplist updates wouldn't land on the right
// shortcut. Moving the call here, before app.whenReady, fixes that.
if (process.platform === 'win32') {
  try { app.setAppUserModelId('com.nipscern.sapho'); }
  catch (_) { /* setAppUserModelId is best-effort; failure here doesn't block boot */ }
}

import lifecycle from './main/lifecycle.js';
import * as windows from './main/windows.js';
import updater from './main/updater.js';

import filesIpc from './main/ipc/files.js';
import * as projectIpc from './main/ipc/project.js';
import * as compileIpc from './main/ipc/compile.js';
import executorIpc from './main/compile/executor.js';
import * as prismIpc from './main/ipc/prism.js';
import * as veribleLsp from './main/lsp/verible_lsp.js';
import * as slangLsp from './main/lsp/slang_lsp.js';
import clangFormat from './main/format/clang_format.js';
import pythonFormat from './main/format/python_format.js';
import * as treeSitter from './main/treesitter/grammars.js';
import systemIpc from './main/ipc/system.js';
import aiIpc from './main/ipc/ai.js';
import * as gitIpc from './main/ipc/git.js';
import githubAuthIpc from './main/ipc/github_auth.js';
import * as githubForgetIpc from './main/ipc/github_forget.js';
import gitlabAuthIpc from './main/ipc/gitlab_auth.js';
import spfLocatorIpc from './main/ipc/spf_locator.js';
import * as bugReportIpc from './main/ipc/bug_report.js';
import * as componentsIpc from './main/ipc/components.js';
import exemplosIpc from './main/ipc/exemplos.js';
import searchIpc from './main/ipc/search.js';
import historicoIpc from './main/ipc/history.js';
import shellIpc from './main/ipc/shell.js';
import * as previewIpc from './main/ipc/preview.js';
import surferTabIpc from './main/ipc/surfer_tab.js';
import pylibsIpc from './main/ipc/pylibs.js';
import docsIpc from './main/ipc/docs.js';
import docsWindowIpc from './main/ipc/docs_window.js';
import treeUndoIpc from './main/ipc/tree_undo.js';
import * as runLogIpc from './main/ipc/run_log.js';
import pylibWatch from './main/python/pylib_watch.js';
import sacStatus from './main/sac_status.js';
import { isDev, componentsPath } from './main/paths.js';
import tempGc from './main/temp_gc.js';
import fs from 'node:fs';
import path from 'node:path';


// Scheme privileges are read once, at Chromium startup — this MUST stay above
// app.whenReady (the handler itself is installed inside it, further down).
previewIpc.registerScheme();

// Register lifecycle (single-instance lock, app events, cleanup). If we lost
// the lock, the function returns false after calling app.quit() — bail out so
// we don't keep registering handlers in a dying process.
const acquiredLock = lifecycle.register();
if (acquiredLock) {
  windows.registerWindowControls();
  filesIpc.register();
  projectIpc.register();
  compileIpc.register();
  executorIpc.register();
  prismIpc.register();
  veribleLsp.register();
  slangLsp.register();
  clangFormat.register();
  pythonFormat.register();
  treeSitter.register();
  systemIpc.register();
  aiIpc.register();
  githubAuthIpc.register();
  githubForgetIpc.register();
  gitlabAuthIpc.register();
  spfLocatorIpc.register();
  bugReportIpc.register();
  componentsIpc.register();
  exemplosIpc.register();
  gitIpc.register();
  searchIpc.register();
  historicoIpc.register();
  shellIpc.register();
  previewIpc.register();
  surferTabIpc.register();
  pylibsIpc.register();
  docsIpc.register();
  docsWindowIpc.register();
  treeUndoIpc.register();
  runLogIpc.register();
  // Vigia das bibliotecas Python: ronda periodica + ao recuperar o foco.
  // Verificar so no boot nao bastaria — a corrupcao acontece com o app aberto.
  pylibWatch.start();
  // Updater IPC must be registered at boot, not lazily — the splash window
  // calls `getAppVersion()` before the autoUpdater itself is initialized.
  updater.registerIpc();
  // Smart App Control: o renderer pergunta no boot e avisa se a maquina esta
  // em modo de bloqueio, onde a toolchain sem assinatura nao roda (relato #6).
  sacStatus.register();

  app.whenReady().then(async () => {
    // ANTES de qualquer janela: se uma atualizacao foi baixada numa sessao
    // anterior, ela se instala agora e o processo sai. E o par do
    // `autoInstallOnAppQuit = false` do updater, e a razao esta la: instalar no
    // fechamento e instalar no momento em que a pessoa desliga a maquina.
    //
    // Aqui, e nao depois da splash, porque o que se ganha e justamente nao
    // mostrar uma janela que vai morrer em seguida. Se nao houver pendente, ou
    // se a rede nao responder no prazo curto, a funcao devolve falso na hora e
    // o arranque segue como sempre.
    if (!isDev && await updater.aplicarAtualizacaoPendente()) return;

    // MSYS tools (bash/make under the Verilator build, and cocotb) resolve
    // `/tmp` to <msysRoot>/tmp. A packaged build — or a freshly-copied
    // components/ tree — may not carry that empty directory, so bash warns
    // "could not find /tmp, please create" and temp-file-using steps can
    // break. Create it once at startup; best-effort (absence only re-triggers
    // the warning, never crashes boot).
    try {
      fs.mkdirSync(path.join(componentsPath, 'Packages', 'msys', 'tmp'), { recursive: true });
    } catch (_) { /* best-effort */ }

    // Crash net: wipe the components/Temp scratch tree BEFORE the window exists.
    // The quit-time wipe (main/lifecycle.js) is the normal path; a hard crash
    // leaves the last session's scratch behind, and this clears it before any
    // build can read stale artifacts. Synchronous on purpose — ordered strictly
    // before the renderer (and thus any compile) comes up. See main/temp_gc.js.
    try {
      tempGc.clearTempFolderSync(componentsPath);
    } catch (_) { /* best-effort */ }

    // Rede de segurança da mesma família: se a sessão anterior caiu, o que a
    // árvore tinha removido ficou esperando em userData em vez de estar na
    // Lixeira. Não é perda, é lugar errado — mandamos para onde deveria ter
    // chegado. Sem await: nada depende disto para a janela subir.
    treeUndoIpc.drain()
      .catch((e: unknown) => log.warn('[main] falha ao esvaziar a espera do desfazer:', e));

    // Universal startup temp hygiene (best-effort, non-blocking, startup ONLY —
    // synchronous fs at quit would slow the close). Clears the AI image-attachment
    // carry-over (one-shot per turn) AND the stale aurora-mcp-<pid>.json configs
    // Claude Code writes, which were never cleaned and piled up. See main/temp_gc.js.
    try { tempGc.runStartupGC(); } catch (_) { /* best-effort */ }

    // Render the initial jumplist before the user has a chance to
    // right-click the taskbar icon. createMainWindow used to handle
    // this, but moving it here means the list is set even during the
    // splash-screen window (when no main window exists yet) — and the
    // very first taskbar interaction already shows our entries.
    try { windows.rebuildJumpList?.(); }
    catch (_) { /* jumplist is decorative on startup; rebuildJumpList logs internally */ }

    // Content-Security-Policy — security hardening, audited per directive (§13.G).
    // Delivered as a response header on the default session so it covers BOTH the
    // packaged file:// load and the dev server. Every token is load-bearing:
    //   unsafe-eval  → Monaco 0.52's AMD loader (new Function); the renderer has none.
    //                  So sai com o Monaco em ESM/bundle proprio; ate la, e o
    //                  unico resquicio de execucao dinamica na politica.
    //   unsafe-inline (SO em style-src) → Monaco/Lit/KaTeX runtime-generated
    //                  styles + style= attrs. Em script-src ele CAIU em
    //                  03/09/2026: todos os <script> inline e o unico onclick=
    //                  viraram arquivos (js/app/early_project_name.js,
    //                  chrome_wiring.js, monaco_amd_config.js e os *_boot/
    //                  *_sky de html/), entao HTML injetado no renderer deixa
    //                  de executar script — que era o risco que a auditoria da
    //                  secao 10 apontou, com a ponte expondo shell:start.
    //   blob:(script/worker) → Monaco's blob web-worker under the file:// opaque origin.
    //   data: → base64 chat-image attachments + two CSS svg backgrounds.
    //   file:(font) → the packaged file:// woff2 (opaque origin doesn't match 'self').
    //   connect-src → same-origin i18n/sapho_rules + the local Ollama detect only
    //                 (cloud AI providers + MCP run in MAIN, not the renderer).
    try {
      const devUrl = process.env.AURORA_RENDERER_URL;
      const connectSrc = ["'self'", 'http://localhost:11434', 'http://127.0.0.1:11434'];
      if (!app.isPackaged && devUrl) {
        try {
          const host = new URL(devUrl).host;          // e.g. localhost:5273 (strictPort)
          connectSrc.push(`ws://${host}`, `http://${host}`);
        } catch (_) { /* malformed dev URL — packaged directives still apply */ }
      }
      const csp = [
        "default-src 'self'",
        "script-src 'self' 'unsafe-eval' blob:",
        "style-src 'self' 'unsafe-inline' data:",
        "img-src 'self' data: blob: https://avatars.githubusercontent.com",
        "media-src 'self'",
        "font-src 'self' file:",
        `connect-src ${connectSrc.join(' ')}`,
        "worker-src 'self' blob:",
        "child-src 'self' blob:",
        // aurora-preview: the rendered-HTML preview iframe. It is a real scheme
        // (main/ipc/preview.js), so it ships its own policy and inherits none of
        // this one — which is exactly why the preview can host a CDN-backed plot
        // without any of these directives being loosened for the app itself.
        // http://127.0.0.1:* e o servidor local da aba do Surfer
        // (main/ipc/surfer_tab.js), que manda a propria CSP em cada resposta.
        `frame-src 'self' blob: data: http://127.0.0.1:* ${previewIpc.SCHEME}:`,
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
      ].join('; ');
      session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
        // This fires for custom schemes too, so the preview must be exempted or
        // we would stamp the app policy right back onto it — reintroducing the
        // blank plot, and `frame-ancestors 'none'` would then block the app from
        // framing it at all. It sends its own CSP; leave the response alone.
        if (previewIpc.isPreviewUrl(details.url)) return callback({});
        if (surferTabIpc.isSurferTabUrl(details.url)) return callback({});
        // O manual offline (Sphinx/Furo) define o tema num <script> inline e
        // e HTML estatico nosso numa view sem ponte: fica sem a politica do
        // app, como sempre esteve. Ver docs.isDocsUrl.
        if (docsIpc.isDocsUrl(details.url)) return callback({});
        const headers = { ...details.responseHeaders };
        // Replace (don't append): drop any CSP a dev server set so ours is authoritative.
        for (const k of Object.keys(headers)) {
          if (k.toLowerCase() === 'content-security-policy') delete headers[k];
        }
        headers['Content-Security-Policy'] = [csp];
        callback({ responseHeaders: headers });
      });
    } catch (e) {
      log.warn('[csp] failed to install Content-Security-Policy:', e);
    }

    // Pedidos de permissao (camera, microfone, geolocalizacao, notificacao,
    // midi, hid...) eram CONCEDIDOS por padrao, porque nenhuma sessao tinha
    // handler, e o iframe aurora-preview roda HTML arbitrario do usuario. A
    // AURORA nao usa nenhuma dessas capacidades no renderer; a unica exigida
    // por paginas comuns e a escrita saneada no clipboard (botao "copiar" de
    // um export de grafico, o proprio Monaco). Nega-se o resto, com log, para
    // um pedido legitimo futuro aparecer no main.log em vez de sumir calado.
    try {
      const permitidas = new Set(['clipboard-sanitized-write']);
      session.defaultSession.setPermissionRequestHandler((wc, permission, callback) => {
        const ok = permitidas.has(permission);
        if (!ok) log.info(`[perm] negado: ${permission} pedido por ${wc?.getURL?.() || '?'}`);
        callback(ok);
      });
      session.defaultSession.setPermissionCheckHandler((_wc, permission) => permitidas.has(permission));
    } catch (e) {
      log.warn('[perm] failed to install permission handlers:', e);
    }

    // Serves the editor's rendered-HTML preview. Must come after app.whenReady,
    // and after the CSP block above so the exemption is already in place for the
    // first request. Failing here only costs the preview, so it must not throw.
    try { previewIpc.installProtocol(); }
    catch (e) { log.warn('[preview] failed to install the preview protocol:', e); }

    windows.createSplashScreen(); // splash schedules createMainWindow itself
  });
}
/* v8 ignore stop */
