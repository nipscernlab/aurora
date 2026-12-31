/**
 * claude_code.ts: Claude Code CLI bridge for Aurora Intelligence.
 *
 * Lets the AI panel talk to the user's Claude Pro/MAX *subscription*
 * instead of a metered API key. It does this by shelling out to the
 * locally-installed `claude` CLI in print mode:
 *
 *     claude -p --output-format stream-json --verbose --include-partial-messages
 *
 * The CLI authenticates with the subscription via its own OAuth login
 * (`claude auth login`); Aurora never sees or stores a token. We deliberately
 * strip `ANTHROPIC_API_KEY` from the child environment so the CLI cannot
 * silently fall back to metered API billing.
 *
 * The stream-json events the CLI emits are translated into the *same*
 * `ai:chat-event` packets that `chat.js` produces, so the renderer's
 * chat loop is transport-agnostic:
 *
 *   { type:'text-delta',  delta }
 *   { type:'tool-call',   toolName, args }
 *   { type:'tool-result', toolName, result }
 *   { type:'finish',      text, usage }
 *   { type:'aborted',     text }
 *   { type:'error',       message }
 */

import { spawn, execFile, type ChildProcess } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
import log from 'electron-log';

import state from '../state.js';
import { spfDoSender } from '../ipc/project_paths.js';
import auroraMcp from './aurora_mcp_server.js';
import cliLocator from './cli_locator.js';
import cliDownloader from './cli_downloader.js';
import attachments from './attachments.js';
import { viaCmd } from './linha_do_cmd.js';
import { CLI_INACTIVITY_MS, MCP_TOOL_CALL_MS, MCP_STARTUP_MS } from './timeouts.js';
// Agent SDK engine (ESTUDO §18.5 step 2), preferred transport; this module's
// spawn path below remains as the automatic fallback (and the shim-binary path).
import * as claudeAgent from './claude_agent.js';
import { REGRAS_CLAUDE } from './mcp_tool_rules.js';
// Shared with the Agent SDK engine (claude_agent.js), one list, two consumers.
// Two hand-kept copies is exactly how AskUserQuestion drifted back on over
// there and silently stopped rendering its card. See native_tools.js.
import { NATIVE_TOOLS, DISALLOWED_TOOLS, PRE_APROVADAS_SEM_WEB, PERMISSION_MODE } from './native_tools.js';

/*
 * Compilado por `tsc` (npm run build:ts, tsconfig.main.json) num
 * claude_code.js CommonJS ao lado; quem consome continua fazendo
 * require('./ai/claude_code').
 */

/** Quem pediu o turno: o webContents da janela, ou o que os testes passam. */
type Janela = {
  id?: number;
  isDestroyed(): boolean;
  send(canal: string, pacote: unknown): void;
} | null | undefined;

/** Um turno em voo: o processo da CLI, ou os controles que o SDK registra. */
type Sessao = {
  proc?: ChildProcess;
  owner?: number | null;
  markAborted?: () => void;
  stop?: () => void;
  pushUserMessage?: (content: string) => unknown;
};

/** O claudeAiOauth do .credentials.json, no que interessa aqui. */
type Credenciais = {
  accessToken?: string;
  refreshToken?: string;
  subscriptionType?: string;
  rateLimitTier?: string;
  expiresAt?: number | string;
};

/** Uma janela de limite de uso, como a CLI a manda. */
type JanelaDeLimite = { rateLimitType: string; [k: string]: unknown };

/** Uma mensagem da conversa, como o renderer manda. */
type Mensagem = { role: string; content: string; attachments?: unknown[] };

/** O pedido de um turno (ver start). */
type PedidoDoTurno = {
  sessionId?: string;
  conversationId?: string;
  messages?: Mensagem[];
  system?: string;
  systemContext?: string;
  systemFixo?: string;
  modelId?: string;
  effort?: string;
  permission?: string;
};

const { locateClaude } = cliLocator;

/** sessionId → { proc } for in-flight turns. */
const sessions = new Map<string, Sessao>();
/** conversationId → claude CLI session_id, so follow-up turns `--resume`. */
const convSessions = new Map<string, string>();

/** Most recent rate-limit windows, keyed by type ('five_hour' | 'weekly' | …). */
const rateLimitWindows: Record<string, JanelaDeLimite> = {};
/** Tokens / cost tallied across every Claude Code turn this app run. */
let sessionTokens = 0;
let sessionCostUsd = 0;

// ---------------------------------------------------------------------------
//  Binary + credential discovery
// ---------------------------------------------------------------------------

/**
 * Locate the `claude` executable: the copy bundled with Aurora
 * (`@anthropic-ai/claude-code` dependency) first, then a global install
 * on PATH. See `cli_locator.js`, it owns the dev / packaged-app /
 * `.cmd`-shim resolution and caches the result.
 */
function resolveBinary(): { exe: string; viaShim: boolean } | null {
  return locateClaude();
}

/**
 * A pasta de configuracao do Claude Code, onde fica o login: a do
 * CLAUDE_CONFIG_DIR quando ele esta definido, senao ~/.claude. E a mesma regra
 * da CLI (so brancos conta como ausente). Olhar sempre o ~/.claude dava "not
 * signed in" a quem tinha a variavel, com o login funcionando no VS Code (#181).
 */
function pastaDoClaude(): string {
  const daVariavel = (process.env.CLAUDE_CONFIG_DIR || '').trim();
  return daVariavel || path.join(os.homedir(), '.claude');
}

/** Read the Claude Code OAuth credentials (subscription info), or null. */
function readCredentials(): Credenciais | null {
  try {
    const p = path.join(pastaDoClaude(), '.credentials.json');
    const j = JSON.parse(fs.readFileSync(p, 'utf-8'));
    return j && j.claudeAiOauth ? j.claudeAiOauth : null;
  } catch (_) {
    return null;
  }
}

/**
 * O login que a CLI recusou num turno, pela impressao digital dele; null quando
 * nenhum foi recusado.
 *
 * O arquivo de credenciais continua no lugar quando o login vence e nao da mais
 * para renovar, entao a presenca dele nao basta para dizer "conectado" (#425).
 * O `expiresAt` tambem nao serve: ele e do token de acesso, que a CLI renova
 * sozinha. Quem sabe e o turno. A impressao digital e o que faz um login novo
 * valer na hora, sem ninguem avisar.
 */
let loginRecusado: string | null = null;

function impressaoDoLogin(creds: Credenciais): string {
  return createHash('sha256').update(`${creds.accessToken}|${creds.refreshToken}`).digest('hex');
}

/** Ha um login no disco, e a CLI nao o recusou? */
function temLogin(creds: Credenciais | null): boolean {
  return !!(creds && creds.accessToken) && impressaoDoLogin(creds) !== loginRecusado;
}

/** Como a CLI comeca a frase quando nao consegue entrar com o login que tem. */
const LOGIN_RECUSADO = /\b(failed to authenticate|not logged in|authentication_failed)\b/i;

/** O aviso de login, com o caminho do executavel: `claude` pode nao estar no PATH. */
function avisoDeLogin(abertura: string, exe: string): string {
  return `${abertura} Open a terminal (PowerShell or cmd), run\n\n`
    // Como codigo: o balao desenha Markdown, e la a barra invertida do
    // caminho seria lida como escape.
    + `\`"${exe}" auth login\`\n\n`
    + 'and finish the sign-in in the browser. Then open the model menu and click re-check.';
}

function execFileText(binPath: string, args: string[], timeoutMs = 6000): Promise<string> {
  // Same shim issue as spawn(): `.cmd` files require an explicit cmd.exe
  // invocation on Node >= 20.12. Without this, `claude --version` would
  // throw EINVAL even when the binary path exists. The bundled native
  // `.exe` is unaffected and runs directly.
  let cmd = binPath, finalArgs = args, windowsVerbatimArguments = false;
  if (process.platform === 'win32' && /\.(cmd|bat)$/i.test(binPath)) {
    ({ cmd, args: finalArgs, windowsVerbatimArguments } = viaCmd(binPath, args));
  }
  return new Promise<string>((resolve, reject) => {
    execFile(cmd, finalArgs, { timeout: timeoutMs, windowsHide: true, windowsVerbatimArguments }, (err, stdout) => {
      if (err) reject(err);
      else resolve(String(stdout || ''));
    });
  });
}

/**
 * Probe the local Claude Code install + subscription login. Cheap, it
 * reads the credentials file rather than spending tokens on a ping.
 */
export async function detect(): Promise<{
  installed: boolean; downloadable?: boolean; path?: string; version?: string;
  authed?: boolean; plan?: string | null; rateLimitTier?: string | null;
  expiresAt?: number | null; expired?: boolean;
}> {
  const bin = resolveBinary();
  if (!bin) {
    // Not on disk yet. Report whether we CAN fetch it on demand (B12) and
    // whether the subscription is already signed in (creds are independent of
    // the binary, they come from the user's external `claude auth login`), so the
    // panel can offer "downloads on first use" instead of a dead "not installed".
    const creds = readCredentials();
    return {
      installed: false,
      downloadable: cliDownloader.isDownloadable('claude'),
      authed: temLogin(creds),
    };
  }

  let version = '';
  try { version = (await execFileText(bin.exe, ['--version'])).trim(); }
  catch (_) { /* version is best-effort */ }

  const creds = readCredentials();
  const expiresAt = creds && Number(creds.expiresAt) ? Number(creds.expiresAt) : 0;
  return {
    installed: true,
    path: bin.exe,
    version,
    authed: temLogin(creds),
    plan: (creds && creds.subscriptionType) || null,
    rateLimitTier: (creds && creds.rateLimitTier) || null,
    expiresAt: expiresAt || null,
    expired: expiresAt ? Date.now() > expiresAt : false,
  };
}

/** Snapshot of subscription usage for the panel's usage bars. */
export function getUsage() {
  const creds = readCredentials();
  return {
    plan: (creds && creds.subscriptionType) || null,
    session: { tokens: sessionTokens, costUsd: sessionCostUsd },
    windows: Object.values(rateLimitWindows),
  };
}

// ---------------------------------------------------------------------------
//  Chat
// ---------------------------------------------------------------------------

/**
 * O que o turno conta sobre o login. Uma recusa marca o login do disco e troca
 * a frase da CLI, que manda rodar `claude auth login` sem o caminho, pela nossa;
 * um turno que termina bem desfaz a marca. Os dois motores passam por aqui.
 */
function conferirLogin(type: string, data?: Record<string, unknown> | null): Record<string, unknown> | null | undefined {
  if (type === 'finish') loginRecusado = null;
  if (type !== 'error' || !LOGIN_RECUSADO.test(String(data?.message))) return data;
  const creds = readCredentials();
  const bin = resolveBinary();
  if (!creds || !bin) return data;
  log.warn('[ai.claude-code] login refused:', data?.message);
  loginRecusado = impressaoDoLogin(creds);
  return { ...data, message: avisoDeLogin('Your Claude login has expired or was revoked.', bin.exe) };
}

function sendEvent(webContents: Janela, sessionId: string, type: string, dados?: Record<string, unknown> | null): void {
  const data = conferirLogin(type, dados);
  if (!webContents || webContents.isDestroyed()) return;
  try {
    webContents.send('ai:chat-event', { sessionId, type, ...(data || {}) });
  } catch (e) {
    log.warn('[ai.claude-code] send failed:', e instanceof Error ? e.message : e);
  }
}

/**
 * AURORA permission mode → `claude --permission-mode` value.
 *
 * AURORA's mcp__aurora__* tools are gated on the renderer side: every
 * call round-trips through tool_bridge.runTool → tool_runner →
 * aiAssistantManager.confirmToolCall, which shows the inline Allow/Deny
 * card the user actually sees. Whatever the CLI does on top of that
 * MUST not pre-deny a call before it reaches us.
 *
 * The CLI's `default` mode does exactly that in `-p` (non-interactive)
 * print mode: it auto-DENIES writes and bash because it has no TTY to
 * prompt on. So if we mapped 'ask' → 'default', every MCP write tool
 * (create_file, set_top_level, …) would be silently dropped and the
 * user's inline card would never appear. That's the bug we're fixing.
 *
 * Resolution: `dontAsk` (native_tools.ts). It never prompts either, and it
 * lets through only what is pre-approved: the whole mcp__aurora server, so the
 * renderer's inline card stays the single gate for Aurora's tools, plus the web
 * tools. It replaced `bypassPermissions` on 29/10/2026: bypass approved
 * everything, and the native Read reached any file on the machine. Under
 * `dontAsk` Read, Glob and Grep stay inside the turn's folders.
 */
function permissionFlag(_mode?: string): string {
  return PERMISSION_MODE;
}

/**
 * Directory the CLI should treat as the workspace (the open project).
 *
 * O projeto e o da JANELA que pediu o turno. Resolver contra o ultimo projeto
 * aberto em qualquer janela dava ao agente da janela B a pasta do projeto da
 * janela A em `--add-dir`: ele lia e escrevia no projeto errado, e com
 * permissao concedida, porque a pasta estava mesmo autorizada.
 *
 * Sem projeto aberto, a pasta de trabalho e a pasta neutra do agente
 * (agentScratchDir), e nao mais a pasta pessoal. A pasta pessoal ia para o
 * `--add-dir` e para o `additionalDirectories`, e com isso o Read alcancava
 * `~/.ssh` e `~/.claude/.credentials.json`.
 *
 * @param webContents quem pediu o turno (ai.js ja o tem em maos)
 */
function workspaceDir(webContents?: Janela): string {
  const spf = spfDoSender(webContents) || state.currentOpenProjectPath;
  if (spf) {
    try {
      const stat = fs.statSync(spf);
      return stat.isDirectory() ? spf : path.dirname(spf);
    } catch (_) { /* fall through */ }
  }
  return agentScratchDir();
}

/** A neutral scratch directory for the CLI's working dir, deliberately NOT the
 *  project folder. On Windows a process whose cwd is a folder LOCKS it, so with
 *  the project as cwd a `rename_project` couldn't complete until the turn ended.
 *  The project stays fully readable via --add-dir, and every Aurora tool uses
 *  absolute paths, so cwd need not be the project. */
function agentScratchDir(): string {
  const dir = path.join(os.tmpdir(), 'aurora-ai-cwd');
  try { fs.mkdirSync(dir, { recursive: true }); } catch (_) { /* best-effort */ }
  return dir;
}

// ---------------------------------------------------------------------------
//  Aurora tool bridge (MCP)
// ---------------------------------------------------------------------------

/**
 * Reinforcement injected into the first user turn. The MCP server
 * already advertises Aurora's tools to the CLI via `tools/list`, so the
 * model *sees* them regardless, this text tells it to PREFER them and
 * never shell out to the SAPHO toolchain. Without it, a model used to
 * running compilers from a terminal will reach for the (now disabled)
 * Bash tool first.
 */
const MCP_TOOL_RULES = REGRAS_CLAUDE;

/**
 * Tool names removed from the CLI:
 *  - Bash/BashOutput/KillShell/KillBash → can't run SAPHO compilers via a shell.
 *  - Edit/Write/MultiEdit/NotebookEdit (V4) → can't write files directly,
 *    bypassing the renderer's Allow/Deny card. File writes must go through
 *    mcp__aurora__create_file, which IS gated. (Read stays enabled, the image
 *    attachment flow writes a temp file in main and the model reads it.)
 *  - AskUserQuestion → the CLI's NATIVE question tool cannot reach a human
 *    here: we run `-p` with no TTY and no canUseTool
 *    callback, so a native AskUserQuestion self-resolves CLI-side and Aurora
 *    only ever saw an inert chip, the "no question card in bypass mode"
 *    bug. Disallowing it forces the model onto mcp__aurora__ask_user_question
 *    (also steered by MCP_TOOL_RULES), which renders the real interactive
 *    card and pipes the answer back through the MCP bridge.
 */
// NATIVE_TOOLS e DISALLOWED_TOOLS vem de native_tools.js (import no topo).

/**
 * Ensure the Aurora MCP server is up and (re)write the `--mcp-config`
 * file the CLI consumes. The file is tiny and the port is stable for
 * the app's lifetime, but we rewrite each turn so a deleted temp file
 * or a restarted server self-heals.
 *
 * A janela que pediu o turno entra na URL do servidor: e por ela que as
 * ferramentas do agente voltam a rodar no renderer certo com mais de uma
 * janela aberta. Como o arquivo carrega a URL, ele passa a ser POR JANELA
 * tambem, senao a segunda janela reescreveria o arquivo da primeira e as
 * ferramentas das duas iriam para a mesma.
 *
 * @param webContents quem pediu o turno
 * @returns absolute path to the mcp-config JSON
 */
async function ensureMcpConfig(webContents?: Janela): Promise<string> {
  const url = await auroraMcp.ensureStarted(webContents);
  const dono = webContents && !webContents.isDestroyed?.() ? webContents.id : 'x';
  const cfgPath = path.join(os.tmpdir(), `aurora-mcp-${process.pid}-${dono}.json`);
  const config = { mcpServers: { aurora: { type: 'http', url } } };
  fs.writeFileSync(cfgPath, JSON.stringify(config, null, 2), 'utf-8');
  return cfgPath;
}

/**
 * Run one chat turn through the Claude Code CLI.
 *
 *   payload.sessionId       per-turn id (renderer-generated)
 *   payload.conversationId  stable id → enables --resume
 *   payload.modelId         'default' | 'sonnet' | 'opus' | …
 *   payload.effort          low | medium | high | xhigh | max
 *   payload.permission      ask | writes | allow
 */
export async function start(payload: PedidoDoTurno | null | undefined, webContents: Janela): Promise<void> {
  const {
    sessionId, conversationId, messages,
    system, systemContext, systemFixo, effort, modelId, permission,
  } = payload || {};

  if (!sessionId || typeof sessionId !== 'string') {
    throw new Error('sessionId is required');
  }
  if (sessions.has(sessionId)) {
    throw new Error(`session already active: ${sessionId}`);
  }
  if (!Array.isArray(messages) || messages.length === 0) {
    throw new Error('messages must be a non-empty array');
  }

  // Sem login, o binario vem ANTES do aviso (#190). O login se faz com a
  // propria CLI (`claude auth login`), e sem Node no computador nao ha
  // `claude` no PATH: o unico executavel e o que a Aurora tem ou baixa aqui.
  // Conferir o login primeiro poupava os ~230 MB, mas deixava quem nao tem
  // Node sem com o que logar. O aviso leva o caminho do executavel.
  const logado = !!readCredentials();

  let bin = resolveBinary();
  if (!bin) {
    // B12: the installer no longer bundles the CLI, fetch it on first use.
    if (!cliDownloader.isDownloadable('claude')) {
      sendEvent(webContents, sessionId, 'error', {
        message: logado
          ? 'Claude Code CLI not found. Install it, then reopen this panel.'
          : 'Claude Code is not signed in. Run `claude auth login` in a terminal, then reconnect.',
      });
      return;
    }
    try {
      bin = await cliDownloader.ensureCli('claude', {
        onProgress: (p: Record<string, unknown>) => sendEvent(webContents, sessionId, 'cli-download', { ...p, cli: 'Claude Code' }),
      });
      cliLocator.invalidate(); // so detect()/usage see the freshly-installed CLI
    } catch (e) {
      sendEvent(webContents, sessionId, 'error', {
        message: `Could not download Claude Code: ${e instanceof Error ? e.message : e}`,
      });
      return;
    }
  }

  if (!logado) {
    sendEvent(webContents, sessionId, 'error', {
      message: avisoDeLogin('Claude Code is not signed in.', bin.exe),
    });
    return;
  }

  // ---- Agent SDK engine (preferred) ----------------------------------------
  // Drives the SAME native binary through @anthropic-ai/claude-agent-sdk:
  // clean aborts and no argv limits. Returns false (→ fall through to the legacy spawn)
  // when the SDK can't run: import failure, .cmd-shim-only binary, or the
  // AURORA_CLAUDE_LEGACY_CLI=1 escape hatch.
  try {
    const handled = await claudeAgent.tryStart(
      // A CLI recebe o system prompt INTEIRO, como sempre recebeu: a separacao
      // entre estavel e variavel existe para o cache da API da Anthropic, e o
      // processo da CLI tem o cache dele. Juntar aqui mantem o comportamento
      // identico ao de antes da separacao.
      // A CLI recebe o system prompt INTEIRO, na mesma ordem em que ele e
      // montado para a API. A separacao em tres blocos existe para as marcas de
      // cache do caminho de API; aqui ela so precisa ser desfeita.
      {
        sessionId,
        conversationId,
        messages,
        system: (system || '') + (systemFixo || '') + (systemContext || ''),
        modelId,
        effort,
        bin,
      },
      // O claude_agent.js declara o WebContents inteiro do Electron, e daqui
      // so se usa id, isDestroyed e send: o resto nunca e lido.
      webContents as unknown as Electron.WebContents,
      {
        sendEvent,
        convSessions,
        sessions,
        addUsage: (t: number, c: number) => { sessionTokens += t; sessionCostUsd += c; },
        setRateLimit: (info: JanelaDeLimite) => { rateLimitWindows[info.rateLimitType] = info; },
        workspaceDir,
      },
    );
    if (handled) {
      // O dono da sessao e a janela que a pediu: e por ele que o reaper de
      // reload (windows.js) decide o que matar sem derrubar a IA das outras.
      const s = sessions.get(sessionId);
      if (s) s.owner = webContents?.id ?? null;
      return;
    }
    log.info('[ai.claude-code] Agent SDK unavailable — using legacy CLI spawn');
  } catch (e) {
    // tryStart reports its own TURN errors as chat-events; reaching here
    // means the engine wiring itself blew up, surface it rather than
    // double-running the turn through the legacy path.
    sendEvent(webContents, sessionId, 'error', {
      message: `Claude engine error: ${e instanceof Error ? e.message : e}`,
    });
    return;
  }

  // ---- legacy CLI spawn (fallback) ------------------------------------------

  // Resume the CLI-side conversation when we already have its id; that
  // keeps prompt-cache hits and means we only send the new user turn.
  const resumeId = conversationId ? convSessions.get(conversationId) : null;
  const last = messages[messages.length - 1];
  let prompt = (last && last.content) || '';
  // Composer attachments: inline file text; write images to temp files and
  // reference their paths, Claude Code reads images natively with its Read tool.
  prompt += attachments.buildPromptSuffix(last && last.attachments, { imagesAsFiles: true });

  // No CLI session to resume but the renderer handed us history (user
  // switched to Claude Code mid-thread, or the app restarted): fold the
  // prior turns into the prompt so context isn't lost.
  if (!resumeId && messages.length > 1) {
    const transcript = messages.slice(0, -1)
      .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
      .join('\n\n');
    prompt = `<conversation_context>\n${transcript}\n</conversation_context>\n\n${prompt}`;
  }

  // Large system prompts ride along inside the prompt body (the CLI
  // reads it via stdin, so it can be arbitrarily long). Resumed
  // sessions skip this, the prior turn already taught the model the
  // rules, sending them again costs tokens for no gain.
  // (Set below, after we know whether inlineSystem was deferred.)

  const args = [
    '-p',
    '--output-format', 'stream-json',
    '--verbose',
    '--include-partial-messages',
    '--permission-mode', permissionFlag(permission),
    // Pre-approved under `dontAsk`; anything else is denied (native_tools.ts).
    // Sem a web: aqui nao ha gancho para o cartao (ver cartao_da_web.ts).
    '--allowedTools', PRE_APROVADAS_SEM_WEB.join(','),
    // No settings from disk: an `allow` rule in the user's ~/.claude would
    // reopen what `dontAsk` closes. An empty list is the documented form.
    '--setting-sources', '',
    // --tools is the allowlist: the built-in surface is exactly this, and the
    // CLI's future additions stay off until someone adds them deliberately.
    // Comma-separated is the form `--help` documents for this flag.
    '--tools', NATIVE_TOOLS.join(','),
    // Redundant with --tools, kept anyway: disallowed-tools wins over every
    // permission mode, so no turn can PowerShell its way around Aurora's
    // compile pipeline. Space-separated, which is what this flag has always
    // been given here.
    '--disallowed-tools', DISALLOWED_TOOLS.join(' '),
    // Only Aurora's bridge, never a user/project .mcp.json, so behaviour is
    // deterministic across machines; without the bridge, no MCP at all.
    '--strict-mcp-config',
  ];
  if (modelId && modelId !== 'default') args.push('--model', modelId);
  if (effort) args.push('--effort', effort);
  if (resumeId) args.push('--resume', resumeId);

  // Aurora tool bridge
  // ------------------
  // Hand the CLI Aurora's own tool surface (compile_all, set_top_level,
  // select_wave_signals, get_terminal_output, …) as an MCP server, so
  // the model drives Aurora's pipeline instead of shelling out to
  // cmmcomp / iverilog / gtkwave.
  //
  // If the MCP server fails to come up, the turn runs WITHOUT it, and with the
  // same native surface as always: read and search inside the project, and the
  // web. Until 29/10/2026 that failure also dropped --tools and
  // --disallowed-tools, and the turn got Bash, Write and Edit with no card.
  let mcpReady = false;
  try {
    const cfgPath = await ensureMcpConfig(webContents);
    args.push('--mcp-config', cfgPath);
    mcpReady = true;
  } catch (e) {
    log.warn('[ai.claude-code] Aurora MCP bridge unavailable — turn runs without Aurora tools:', e instanceof Error ? e.message : e);
  }

  // System prompt routing
  // ---------------------
  // On Windows, command-line args are capped at 32767 chars (cmd.exe is
  // even stricter at ~8191). Aurora's SYSTEM_PROMPT carries the full
  // SAPHO knowledge base, it overflows that cap and we hit
  // "The command line is too long" / ENAMETOOLONG. Anything past a
  // conservative threshold gets folded into the prompt body instead of
  // being passed through `--append-system-prompt`, so the shell never
  // touches it. Small system prompts still take the CLI flag (which is
  // slightly preferred because it stays out of the user-message
  // transcript on resume).
  // Pelo .cmd tudo vai no corpo: o cmd.exe nao carrega quebra de linha num
  // argumento (main/ai/linha_do_cmd.ts).
  const SYS_INLINE_THRESHOLD = 2048;
  const peloCmd = bin.viaShim && process.platform === 'win32';
  let inlineSystem = '';
  if (system) {
    if (system.length > SYS_INLINE_THRESHOLD || peloCmd) {
      inlineSystem = system;
    } else {
      args.push('--append-system-prompt', system);
    }
  }

  // The CLI's working directory MUST NOT be the project folder: on Windows a
  // process whose cwd is a folder LOCKS it, so a project rename couldn't complete
  // until the turn ended. Run the agent from a neutral scratch dir; the project
  // stays readable via --add-dir, and every Aurora tool uses absolute paths.
  const projectDir = workspaceDir(webContents);
  const cwd = agentScratchDir();
  args.push('--add-dir', projectDir);            // project files stay readable (native Read)
  if (cwd !== projectDir) args.push('--add-dir', cwd);
  try { fs.mkdirSync(attachments.ATT_DIR, { recursive: true }); } catch (_) { /* best-effort */ }
  args.push('--add-dir', attachments.ATT_DIR);   // so native Read can open attached images

  // Stitch the deferred system prompt onto the user message so the
  // shell never sees its bulk. Only on a fresh session, resumed CLI
  // sessions already have the rules in context.
  if (inlineSystem && !resumeId) {
    prompt = `<aurora_system_rules>\n${inlineSystem}\n</aurora_system_rules>\n\n${prompt}`;
  }

  // Tell the model to prefer the mcp__aurora__* tools over the shell.
  // Fresh sessions only, a resumed CLI session already has this in
  // context, and re-sending it would cost a prompt-cache miss.
  if (mcpReady && !resumeId) {
    prompt = `<aurora_mcp_tools>\n${MCP_TOOL_RULES}\n</aurora_mcp_tools>\n\n${prompt}`;
  }

  // Strip API-key env vars so the CLI authenticates with the *subscription*
  // (OAuth) and never silently falls back to metered API billing.
  const env = { ...process.env };
  delete env.ANTHROPIC_API_KEY;
  delete env.ANTHROPIC_AUTH_TOKEN;

  // MCP tool-call read timeout.
  // ---------------------------
  // The CLI's MCP client cuts a `tools/call` off after 120s by default and
  // reports `timed out awaiting tools/call after 120s` to the model, which
  // then marks the tool FAILED even when Aurora's side finished the work.
  // That's the "rename_project failed but the project actually got renamed"
  // bug: rename_project / rename_processor release watchers → move the folder
  // → rewrite the .spf → reopen, and on a large project or busy disk that
  // runs past 120s. tool_bridge already gives those tools a 5-min leash
  // (SLOW_TIMEOUT_MS), so the renderer resolves correctly, the CLI was just
  // hanging up first. Raise MCP_TOOL_TIMEOUT above that bridge ceiling so the
  // CLI waits for tool_bridge to settle (success or its own timeout) instead
  // of inventing a false failure. Respect an explicit user override if set.
  if (!env.MCP_TOOL_TIMEOUT) env.MCP_TOOL_TIMEOUT = String(MCP_TOOL_CALL_MS);
  if (!env.MCP_TIMEOUT) env.MCP_TIMEOUT = String(MCP_STARTUP_MS); // server startup

  let proc: ChildProcess;
  try {
    // On Windows, npm installs the CLI as `claude.cmd` (a batch shim).
    // Since Node v20.12 (CVE-2024-27980) `.bat`/`.cmd` files cannot be
    // launched directly via `spawn(bin, args)`, they need cmd.exe. Each
    // argument is escaped for it (linha_do_cmd.ts): a project path with `&`
    // used to end the command there and run the rest.
    if (peloCmd) {
      const c = viaCmd(bin.exe, args);
      proc = spawn(c.cmd, c.args, {
        cwd, env, windowsHide: true, windowsVerbatimArguments: c.windowsVerbatimArguments,
      });
    } else {
      proc = spawn(bin.exe, args, { cwd, env, windowsHide: true });
    }
  } catch (e) {
    sendEvent(webContents, sessionId, 'error', { message: `Failed to launch Claude Code: ${e instanceof Error ? e.message : e}` });
    return;
  }

  let stdoutBuf = '';
  let stderrBuf = '';
  let fullText = '';
  let finished = false;
  let aborted = false;
  const seenToolCalls = new Set<string>();
  // tool_use_id → toolName, so when the CLI replies with a `tool_result`
  // user-block we can re-attach the original tool name + emit a
  // tool-result event the renderer can actually correlate. Without this
  // map every chip would stay in the "running…" state forever because
  // we used to emit `toolName: 'tool'` (literal) on every result.
  const toolUseNames = new Map<string, string>();

  // Anti-freeze: if the CLI goes silent for this long with NO tool call in
  // flight, treat it as wedged and kill it so the renderer isn't left spinning.
  // The CLI's own tools and Aurora's MCP tools populate pendingTools, so a long
  // compile or an open ask card (an outstanding tool) never trips it. A Set
  // (keyed by tool-use id), not a counter, so a duplicate/out-of-order tool
  // event can't desync it (which would pause the timer forever or fire it
  // during a legit tool).
  const INACTIVITY_MS = CLI_INACTIVITY_MS;
  const pendingTools = new Set<string | null>();
  let stalled = false;

  // Tree-kill the CLI + its children (MCP client, any grandchildren). Shared by
  // the inactivity reaper, the absolute-ceiling reaper, and a hard-stop. The
  // `close` handler still fires after this, so callers don't double-handle.
  const killProcTree = () => {
    try {
      if (process.platform === 'win32' && proc.pid) {
        spawn('taskkill', ['/pid', String(proc.pid), '/T', '/F'], { windowsHide: true });
      } else { proc.kill('SIGTERM'); }
    } catch (_) { /* the close handler still fires */ }
  };

  let inactivityTimer: ReturnType<typeof setTimeout> | null = null;
  const armInactivity = () => {
    if (inactivityTimer) { clearTimeout(inactivityTimer); inactivityTimer = null; }
    if (finished || aborted || pendingTools.size > 0) return;
    const t = setTimeout(() => {
      if (t !== inactivityTimer) return; // a newer arm (or cleanup) superseded us
      stalled = true;
      killProcTree();
    }, INACTIVITY_MS);
    inactivityTimer = t;
  };

  // NB: there is deliberately NO absolute per-turn time limit. A real agentic
  // task (a large refactor, several slow compiles, deep reasoning) can run for a
  // long time and must NOT be cut off by an arbitrary clock. Orphans are handled
  // by OWNERSHIP instead (see killAll / the renderer-reload reaper in
  // windows.js): a turn is reaped when nobody is listening for it anymore, the
  // panel was abandoned, the renderer reloaded, or the app is quitting, never
  // because it "took too long". The inactivity reaper above only fires on pure
  // silence with no tool in flight (a genuinely wedged CLI), which is a liveness
  // signal, not a deadline.
  sessions.set(sessionId, { proc, owner: webContents?.id ?? null, markAborted: () => { aborted = true; } });

  try { proc.stdin!.write(prompt); proc.stdin!.end(); }
  catch (_) { /* the CLI may have exited already; close path handles it */ }
  armInactivity();

  // O stream-json da CLI nao tem tipo publicado: le-se campo a campo.
  const handleObject = (obj: any) => {
    if (!obj || typeof obj !== 'object') return;
    switch (obj.type) {
      case 'system':
        if (obj.subtype === 'init' && obj.session_id && conversationId) {
          convSessions.set(conversationId, obj.session_id);
        }
        break;

      case 'rate_limit_event': {
        const info = obj.rate_limit_info;
        if (info && info.rateLimitType) rateLimitWindows[info.rateLimitType] = info;
        break;
      }

      case 'stream_event': {
        const ev = obj.event || {};
        if (ev.type === 'content_block_delta' && ev.delta) {
          if (ev.delta.type === 'text_delta' && ev.delta.text) {
            fullText += ev.delta.text;
            sendEvent(webContents, sessionId, 'text-delta', { delta: ev.delta.text });
          }
        }
        break;
      }

      case 'assistant': {
        // Tool calls (Claude Code's own Read/Edit/Bash/… tools). Text is
        // already streamed via stream_event deltas, so only chips here.
        const blocks = (obj.message && obj.message.content) || [];
        for (const b of blocks) {
          if (b && b.type === 'tool_use' && !seenToolCalls.has(b.id)) {
            seenToolCalls.add(b.id);
            const toolName = b.name || 'tool';
            toolUseNames.set(b.id, toolName);
            sendEvent(webContents, sessionId, 'tool-call', {
              toolUseId: b.id,
              toolName,
              args: b.input || {},
            });
            pendingTools.add(b.id);
          }
        }
        break;
      }

      case 'user': {
        // Results of the CLI's own tool runs. Each tool_result block
        // carries a `tool_use_id` that points back to the matching
        // tool_use block from the prior assistant turn, we look up the
        // original toolName from that map so the renderer's chip can
        // close on the right one. Content of the result is forwarded
        // so the saved conversation preserves the full transcript.
        const blocks = (obj.message && obj.message.content) || [];
        for (const b of blocks) {
          if (b && b.type === 'tool_result') {
            const id = b.tool_use_id || null;
            const name = (id && toolUseNames.get(id)) || 'tool';
            // CLI puts result text in `b.content`. It can be a string or
            // an array of content-blocks ([{type:'text',text:'…'}]).
            let resultText = '';
            if (typeof b.content === 'string') {
              resultText = b.content;
            } else if (Array.isArray(b.content)) {
              resultText = b.content
                .map((c: { type?: string; text?: string } | null) => (c && c.type === 'text' ? c.text : ''))
                .filter(Boolean).join('\n');
            }
            sendEvent(webContents, sessionId, 'tool-result', {
              toolUseId: id,
              toolName: name,
              result: {
                ok: !b.is_error,
                content: resultText,
                ...(b.is_error ? { error: resultText || 'tool reported an error' } : {}),
              },
            });
            pendingTools.delete(id);
          }
        }
        break;
      }

      case 'result': {
        finished = true;
        const text = typeof obj.result === 'string' && obj.result ? obj.result : fullText;
        const u = obj.usage || {};
        const totalTokens =
          (u.input_tokens || 0) + (u.output_tokens || 0) +
          (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0);
        sessionTokens += totalTokens;
        sessionCostUsd += Number(obj.total_cost_usd) || 0;
        if (obj.is_error) {
          // A failed --resume usually means the CLI-side session is gone;
          // drop the mapping so the next turn starts a fresh conversation.
          if (resumeId && conversationId) convSessions.delete(conversationId);
          sendEvent(webContents, sessionId, 'error', {
            message: text || obj.api_error_status || 'Claude Code reported an error.',
          });
        } else {
          sendEvent(webContents, sessionId, 'finish', {
            text,
            usage: { totalTokens },
          });
        }
        break;
      }

      default:
        break;
    }
  };

  proc.stdout!.on('data', (chunk: Buffer) => {
    stdoutBuf += chunk.toString();
    let nl;
    while ((nl = stdoutBuf.indexOf('\n')) !== -1) {
      const line = stdoutBuf.slice(0, nl).trim();
      stdoutBuf = stdoutBuf.slice(nl + 1);
      if (!line) continue;
      try { handleObject(JSON.parse(line)); }
      catch (_) { /* non-JSON noise — ignore */ }
    }
    armInactivity();
  });

  proc.stderr!.on('data', (chunk: Buffer) => { stderrBuf += chunk.toString(); });

  proc.on('error', (err) => {
    sessions.delete(sessionId);
    if (inactivityTimer) { clearTimeout(inactivityTimer); inactivityTimer = null; }
    if (!finished) {
      sendEvent(webContents, sessionId, 'error', { message: `Claude Code failed to start: ${err instanceof Error ? err.message : err}` });
    }
  });

  proc.on('close', (code) => {
    sessions.delete(sessionId);
    if (inactivityTimer) { clearTimeout(inactivityTimer); inactivityTimer = null; }
    if (stalled) {
      sendEvent(webContents, sessionId, 'error', { message: 'Claude Code stopped responding (no output). Please try again.' });
      return;
    }
    if (aborted) {
      sendEvent(webContents, sessionId, 'aborted', { text: fullText });
      return;
    }
    if (finished) return;          // a `result` event already closed the turn
    if (fullText) {
      sendEvent(webContents, sessionId, 'finish', { text: fullText, usage: null });
    } else {
      // Crash before any output, a stale --resume target is the usual
      // cause; clear it so a retry starts clean.
      if (resumeId && conversationId) convSessions.delete(conversationId);
      const msg = stderrBuf.trim() || `Claude Code exited (code ${code}) without a response.`;
      sendEvent(webContents, sessionId, 'error', { message: msg });
    }
  });
}

/** Stop one session handle, SDK turns expose stop() (Query.interrupt);
 *  legacy spawns expose proc (tree-killed via taskkill on Windows). */
function stopSession(s: Sessao | undefined): boolean {
  if (!s) return false;
  if (s.markAborted) s.markAborted();
  if (typeof s.stop === 'function') {
    try { s.stop(); } catch (_) { /* the stream loop settles the turn */ }
    return true;
  }
  if (!s.proc) return false;
  try {
    if (process.platform === 'win32' && s.proc.pid) {
      spawn('taskkill', ['/pid', String(s.proc.pid), '/T', '/F'], { windowsHide: true });
    } else {
      s.proc.kill('SIGTERM');
    }
  } catch (_) { /* the close handler still fires */ }
  return true;
}

/** Abort an in-flight turn. Returns true if a session was stopped. */
export function abort(sessionId: string): boolean {
  return stopSession(sessions.get(sessionId));
}

/**
 * Push a follow-up into a LIVE turn so it runs in the same CLI session instead
 * of waiting for a fresh dispatch. Only the Agent SDK engine registers a
 * `pushUserMessage` (claude_agent.js), the legacy spawn path has no input
 * channel once `-p` is running, so this returns false there and the renderer
 * falls back to its own follow-up queue. Also returns false once the turn is
 * winding down, which is what keeps a late message from vanishing.
 *
 * @returns true when the live turn accepted it
 */
export function pushUserMessage(sessionId: string, content: string): boolean {
  const s = sessions.get(sessionId);
  if (!s || typeof s.pushUserMessage !== 'function') return false;
  try { return !!s.pushUserMessage(content); }
  catch (e) {
    log.warn('[ai.claude-code] pushUserMessage failed:', e instanceof Error ? e.message : e);
    return false;
  }
}

/**
 * Kill in-flight sessions. Sem argumento, TODAS (saida do app), so Claude Code
 * CLI subprocesses (and their children, via taskkill /T) aren't orphaned. Com
 * `ownerId` (id do webContents), so as daquela janela: o reaper de reload em
 * windows.js chamava sem filtro, e um Ctrl+R em qualquer janela matava as
 * CLIs de IA de todas.
 */
export function killAll(ownerId?: number): void {
  for (const [id, s] of sessions) {
    if (ownerId != null && s.owner !== ownerId) continue;
    stopSession(s);
    sessions.delete(id);
  }
}

/** Drop the cached CLI-side session for a conversation (e.g. on "new chat"). */
export function forgetConversation(conversationId: string): void {
  if (conversationId) convSessions.delete(conversationId);
}
