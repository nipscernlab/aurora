/**
 * claude_agent.ts: Claude Agent SDK engine for the Claude Code bridge.
 *
 * Modernization step 2 of the AI-system roadmap (ESTUDO §18.5): instead of
 * shelling out to `claude -p --output-format stream-json` and re-parsing
 * NDJSON, this engine drives the SAME native CLI binary through the official
 * `@anthropic-ai/claude-agent-sdk` (`query()`), which owns the process,
 * the control protocol and the message parsing. What that buys us:
 *
 *   - Clean stops via Query.interrupt() (no taskkill trees).
 *   - No Windows argv-length limits for the system prompt (it rides the
 *     SDK's control channel, not the command line).
 *   - Structured SDKMessages (same shapes as stream-json, pre-parsed).
 *
 * The engine keeps FULL event parity with the legacy spawn path in
 * claude_code.js: same `ai:chat-event` packets, same convSessions /
 * usage / rate-limit bookkeeping (shared via the `host` bag claude_code
 * passes in). claude_code.start() calls tryStart() first and falls back
 * to the legacy spawn when the SDK is unavailable (import failure,
 * shim-only binary) or when AURORA_CLAUDE_LEGACY_CLI=1 is set.
 *
 * NOTE (kept in sync with claude_code.js): the disallowed-tools list and the
 * MCP rules text below MIRROR the legacy constants. They used to differ on
 * AskUserQuestion, this engine kept the native tool enabled on the premise
 * that `canUseTool` still fires for interaction-required tools under
 * bypassPermissions. That premise is FALSE, and the SDK says so out loud:
 *
 *   [CLAUDE_SDK_CAN_USE_TOOL_SHADOWED] canUseTool will not be invoked:
 *   permissionMode 'bypassPermissions' auto-approves every tool call
 *   (except explicit deny rules) before the callback is consulted.
 *
 * So the native question tool self-resolved CLI-side with no human involved
 * and Aurora only ever saw an inert chip, exactly the "no question card in
 * bypass mode" bug the legacy path had already diagnosed and fixed by
 * disallowing it (see claude_code.js). This engine now does the same, and
 * asking is routed through mcp__aurora__ask_user_question, which reaches the
 * renderer and renders a real card.
 *
 * Desde 29/10/2026 o modo e `dontAsk`, e nao mais `bypassPermissions`: o bypass
 * aprovava tudo, e o Read lia qualquer arquivo da maquina, de modo que uma
 * instrucao escondida num arquivo do projeto ou numa pagina lida podia ler um
 * segredo e manda-lo pelo WebFetch. No `dontAsk` so passa o pre-aprovado
 * (native_tools.ts), e Read, Glob e Grep ficam presos as pastas do turno. As
 * configuracoes do usuario (~/.claude) nao sao lidas: uma regra `allow` pessoal
 * reabria o que este modo fecha.
 */

import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';
import log from 'electron-log';

import auroraMcp from './aurora_mcp_server.js';
import toolBridge from './tool_bridge.js';
import { ganchosDaWeb } from './cartao_da_web.js';
import attachments from './attachments.js';
import { CLI_INACTIVITY_MS, MCP_TOOL_CALL_MS, MCP_STARTUP_MS } from './timeouts.js';
import { TRANSIENT_MAX_ATTEMPTS, isTransientAiError, backoffDelay, sleep } from './retry.js';

// ---------------------------------------------------------------------------
//  SDK loading (ESM-only package, dynamic import from CJS, memoized)
// ---------------------------------------------------------------------------

let _sdkPromise: Promise<any>|null = null;
function loadSdk() {
  if (!_sdkPromise) {
    _sdkPromise = import('@anthropic-ai/claude-agent-sdk').catch((e) => {
      _sdkPromise = null; // allow a retry on the next turn
      throw e;
    });
  }
  return _sdkPromise;
}

// ---------------------------------------------------------------------------
//  Constants (SDK-path variants, see module header note)
// ---------------------------------------------------------------------------

// Both lists now live in native_tools.js, one source of truth shared with the
// legacy engine, which is what stops the two from drifting apart again.
import { NATIVE_TOOLS, DISALLOWED_TOOLS, PRE_APROVADAS, PERMISSION_MODE } from './native_tools.js';
import { REGRAS_CLAUDE } from './mcp_tool_rules.js';

const MCP_TOOL_RULES = REGRAS_CLAUDE;

const INACTIVITY_MS = CLI_INACTIVITY_MS; // shared table — see timeouts.js

// How long a stopped turn waits for the CLI to confirm before it is closed.
const STOP_GRACE_MS = 1_000;

// ---------------------------------------------------------------------------
//  Engine
// ---------------------------------------------------------------------------

/** Same neutral scratch cwd rationale as the legacy path (folder locking). */
function agentScratchDir() {
  const dir = path.join(os.tmpdir(), 'aurora-ai-cwd');
  try { fs.mkdirSync(dir, { recursive: true }); } catch (_) { /* best-effort */ }
  return dir;
}

/**
 * Try to run one chat turn through the Agent SDK.
 *
 * @param p.bin  resolved native CLI binary
 * @param host  shared bookkeeping owned by claude_code.js
 * @returns true when the turn was handled here (success
 *   OR failure-with-error-event); false when the SDK is unavailable and the
 *   caller should fall back to the legacy spawn path.
 */
async function tryStart(p: { sessionId: string; conversationId?: string; messages: { role: string; content: string; attachments?: any[]; }[]; system?: string; modelId?: string; effort?: string; bin: { exe: string; viaShim: boolean; }; }, webContents: Electron.WebContents, host: { sendEvent: (wc: any,sid: string,type: string,data: any) => void; convSessions: Map<string,string>; sessions: Map<string,any>; addUsage: (tokens: number,costUsd: number) => void; setRateLimit: (info: any) => void; workspaceDir: (webContents?: any) => string; }): Promise<boolean> {
  const { sessionId, conversationId, messages, system, modelId, effort, bin } = p;
  const { sendEvent, convSessions, sessions, addUsage, setRateLimit, workspaceDir } = host;

  if (process.env.AURORA_CLAUDE_LEGACY_CLI === '1') return false;
  // The SDK spawns the executable directly; a .cmd shim needs cmd.exe
  // (CVE-2024-27980) which the SDK doesn't do, legacy path handles shims.
  if (!bin || !bin.exe || bin.viaShim) return false;

  let sdk;
  try {
    sdk = await loadSdk();
  } catch (e) {
    log.warn('[ai.claude-agent] SDK import failed — using legacy CLI:',
      e instanceof Error ? e.message : e);
    return false;
  }

  // ---- prompt assembly (parity with the legacy path) -----------------------
  const resumeId = conversationId ? convSessions.get(conversationId) : null;
  const last = messages[messages.length - 1];
  let prompt = (last && last.content) || '';
  prompt += attachments.buildPromptSuffix(last && last.attachments, { imagesAsFiles: true });

  if (!resumeId && messages.length > 1) {
    const transcript = messages.slice(0, -1)
      .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
      .join('\n\n');
    prompt = `<conversation_context>\n${transcript}\n</conversation_context>\n\n${prompt}`;
  }

  // ---- MCP bridge -----------------------------------------------------------
  let mcpServers: Record<string,any> = {};
  let mcpReady = false;
  try {
    const url = await auroraMcp.ensureStarted(webContents);
    mcpServers = { aurora: { type: 'http', url } };
    mcpReady = true;
  } catch (e) {
    log.warn('[ai.claude-agent] Aurora MCP bridge unavailable:',
      e instanceof Error ? e.message : e);
  }
  if (mcpReady && !resumeId) {
    prompt = `<aurora_mcp_tools>\n${MCP_TOOL_RULES}\n</aurora_mcp_tools>\n\n${prompt}`;
  }

  // ---- env / dirs ------------------------------------------------------------
  // Subscription billing only: never let the CLI fall back to a metered key.
  const env = { ...process.env };
  // O Opus 5 delega a subagentes com gosto, e cada subagente e uma conta a
  // parte na assinatura da pessoa. Um nivel de profundidade e quatro ao mesmo
  // tempo cobrem o que a AURORA pede (explorar, revisar) sem virar arvore.
  // Documentado em code.claude.com/docs/en/agent-sdk/subagents.
  if (!env.CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH) env.CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH = '1';
  if (!env.CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS) env.CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS = '4';
  delete env.ANTHROPIC_API_KEY;
  delete env.ANTHROPIC_AUTH_TOKEN;
  if (!env.MCP_TOOL_TIMEOUT) env.MCP_TOOL_TIMEOUT = String(MCP_TOOL_CALL_MS); // see legacy note
  if (!env.MCP_TIMEOUT) env.MCP_TIMEOUT = String(MCP_STARTUP_MS);

  // A janela que pediu o turno decide o projeto: `workspaceDir` sem ela cai no
  // ultimo projeto aberto em qualquer janela (ver claude_code.workspaceDir).
  const projectDir = workspaceDir(webContents);
  const cwd = agentScratchDir();
  try { fs.mkdirSync(attachments.ATT_DIR, { recursive: true }); } catch (_) { /* best-effort */ }
  const additionalDirectories = [projectDir, attachments.ATT_DIR];
  if (cwd !== projectDir) additionalDirectories.push(cwd);

  // ---- turn state -------------------------------------------------------------
  const abortController = new AbortController();
  let fullText = '';
  let finished = false;
  let aborted = false;
  let stalled = false;
  // True once ANY message reached us this attempt, the retry gate: a turn
  // may only be replayed while the user has seen nothing (§18.5 item 4).
  let anyEvent = false;
  const seenToolCalls = new Set();
  const toolUseNames = new Map();
  const pendingTools = new Set();

  let inactivityTimer: ReturnType<typeof setTimeout>|null = null;
  const armInactivity = () => {
    if (inactivityTimer) { clearTimeout(inactivityTimer); inactivityTimer = null; }
    if (finished || aborted || pendingTools.size > 0) return;
    const t = setTimeout(() => {
      if (t !== inactivityTimer) return;
      stalled = true;
      try { abortController.abort(); } catch (_) { /* loop exit handles it */ }
      wakeInputNow();   // let promptStream return instead of awaiting forever
    }, INACTIVITY_MS);
    inactivityTimer = t;
  };

  // ---- mid-turn follow-ups -----------------------------------------------------
  // The user can send while a turn is running. Rather than parking the message
  // in the renderer until the turn ends, push it into the LIVE session: it is
  // already in the CLI's transcript, so it runs with no re-dispatch and no
  // context rebuild. Measured against the real CLI (see promptStream below).
  const followUps: string[] = [];
  let wakeInput: ((value?: unknown) => void)|null = null;
  let inputClosed = false;
  // True while a user message is in flight (yielded, `result` not back yet).
  // Exactly ONE may be in flight, see promptStream for why that is load-bearing
  // and not just tidiness.
  let awaitingResult = false;
  const wakeInputNow = () => { const w = wakeInput; wakeInput = null; w?.(); };

  // ---- stop --------------------------------------------------------------------
  // On Windows, aborting the controller only ends the CLI after 5 s, and the
  // SDK keeps delivering the answer meanwhile: the text went on for up to 7 s
  // after the user pressed stop. interrupt() ends the turn inside the CLI,
  // which also keeps what was already written in the conversation. The input
  // stays open until its `result` arrives, because the request travels there.
  // A CLI that does not confirm in STOP_GRACE_MS is closed: close() ends the
  // loop at once, and the SDK ends the process.
  let activeQuery: any = null;
  let stopTimer: ReturnType<typeof setTimeout>|null = null;
  const closeNow = () => {
    inputClosed = true;
    try { activeQuery?.close?.(); } catch (_) { /* already closed */ }
    try { abortController.abort(); } catch (_) { /* noop */ }
    wakeInputNow();   // let promptStream return instead of awaiting forever
  };
  const stopTurn = () => {
    if (stopTimer) return;
    if (typeof activeQuery?.interrupt !== 'function') { closeNow(); return; }
    stopTimer = setTimeout(closeNow, STOP_GRACE_MS);
    Promise.resolve(activeQuery.interrupt()).catch(closeNow);
  };

  sessions.set(sessionId, {
    stop: stopTurn,
    markAborted: () => { aborted = true; },
    /**
     * Feed a follow-up into this live turn. Returns false once the turn is
     * winding down, so the renderer falls back to its own queue instead of
     * dropping the message.
     */
    pushUserMessage: (content: string) => {
      if (inputClosed || finished || aborted || stalled) return false;
      if (typeof content !== 'string' || !content.trim()) return false;
      followUps.push(content);
      wakeInputNow();
      return true;
    },
  });

  /** Add a `result`'s usage to the session totals and return its tokens. */
  const countUsage = (result: any): number => {
    const u = result.usage || {};
    const totalTokens =
      (u.input_tokens || 0) + (u.output_tokens || 0) +
      (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0);
    addUsage(totalTokens, Number(result.total_cost_usd) || 0);
    return totalTokens;
  };

  // ---- message translation (mirrors legacy handleObject) ----------------------
  const handleMessage = (obj: any) => {
    if (!obj || typeof obj !== 'object') return;
    anyEvent = true;
    // Stopped by the user: nothing more reaches the panel. The `result` still
    // counts its usage, and closes the input so the loop below ends.
    if (aborted) {
      if (obj.type === 'result') {
        countUsage(obj);
        inputClosed = true;
        wakeInputNow();
      }
      return;
    }
    switch (obj.type) {
      case 'system':
        if (obj.subtype === 'init' && obj.session_id && conversationId) {
          convSessions.set(conversationId, obj.session_id);
        }
        break;

      case 'rate_limit_event': {
        const info = obj.rate_limit_info;
        if (info && info.rateLimitType) setRateLimit(info);
        break;
      }

      case 'stream_event': {
        const ev = obj.event || {};
        if (ev.type === 'content_block_delta' && ev.delta
            && ev.delta.type === 'text_delta' && ev.delta.text) {
          fullText += ev.delta.text;
          sendEvent(webContents, sessionId, 'text-delta', { delta: ev.delta.text });
        }
        break;
      }

      case 'assistant': {
        const blocks = (obj.message && obj.message.content) || [];
        for (const b of blocks) {
          if (b && b.type === 'tool_use' && !seenToolCalls.has(b.id)) {
            seenToolCalls.add(b.id);
            const toolName = b.name || 'tool';
            toolUseNames.set(b.id, toolName);
            sendEvent(webContents, sessionId, 'tool-call', {
              toolUseId: b.id, toolName, args: b.input || {},
            });
            pendingTools.add(b.id);
          }
        }
        break;
      }

      case 'user': {
        const blocks = (obj.message && obj.message.content) || [];
        for (const b of blocks) {
          if (b && b.type === 'tool_result') {
            const id = b.tool_use_id || null;
            const name = (id && toolUseNames.get(id)) || 'tool';
            let resultText = '';
            if (typeof b.content === 'string') resultText = b.content;
            else if (Array.isArray(b.content)) {
              resultText = b.content
                .map((c: any) => (c && c.type === 'text' ? c.text : ''))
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
        // One yield, one result (promptStream keeps a single message in flight).
        // Anything left in followUps means the CLI has another turn to run in
        // THIS session, so the UI turn is not over yet.
        awaitingResult = false;
        const more = !obj.is_error && !aborted && followUps.length > 0;
        finished = !more;
        const text = typeof obj.result === 'string' && obj.result ? obj.result : fullText;
        const totalTokens = countUsage(obj);
        if (obj.is_error) {
          if (resumeId && conversationId) convSessions.delete(conversationId);
          sendEvent(webContents, sessionId, 'error', {
            message: text || obj.api_error_status || 'Claude Code reported an error.',
          });
          inputClosed = true;
        } else {
          // `more` tells the renderer to seal this segment but KEEP streaming:
          // a follow-up is waiting and answers next in this same session.
          sendEvent(webContents, sessionId, 'finish', { text, usage: { totalTokens }, more });
          if (!more) inputClosed = true;
        }
        // Always wake: either to release the next follow-up, or to let
        // promptStream see inputClosed and RETURN, which is the only thing
        // that ends the output stream and lets the for-await below exit.
        wakeInputNow();
        // Reset the per-segment accumulator so the next in-session turn does not
        // re-emit the previous one's prose as its own result text.
        if (more) fullText = '';
        break;
      }

      default:
        break;
    }
    armInactivity();
  };

  // ---- run ---------------------------------------------------------------------
  // Streaming-input prompt. This generator IS the input channel, and three
  // facts about it were measured against the real CLI, not assumed:
  //
  //  1. The SDK ends the output stream when this generator RETURNS, NOT at
  //     `result`. Left open with nothing to close it, the for-await below never
  //     exits, `finish` never reaches the renderer and the panel streams
  //     forever. Closing on the last outstanding result is what prevents that.
  //  2. priority:'next' lets the in-flight turn finish cleanly and runs the
  //     follow-up right after, in-session (measured: full output, result
  //     success, then a fresh turn for the follow-up).
  //  3. priority:'now' would ABORT the in-flight turn, it comes back
  //     `error_during_execution` and the work in progress is thrown away. That
  //     is an interrupt, not a follow-up, so it is deliberately not used here.
  //
  // Hence ONE message in flight at a time (`awaitingResult`), releasing the
  // next only once the previous result lands. Yielding them eagerly looks
  // fine and is not: the CLI COALESCES queued async messages into a single
  // turn, so three messages came back as two results, one answer silently
  // dropped, and the counter that was supposed to close the input never
  // reached zero, hanging the turn until the 60s backstop. Serialising costs
  // nothing (the user is typing far slower than a turn) and makes the
  // termination rule provable: one yield, one result, close when none queued.
  async function* promptStream() {
    awaitingResult = true;
    yield {
      type: 'user',
      message: { role: 'user', content: prompt },
      parent_tool_use_id: null,
    };
    for (;;) {
      if (!awaitingResult && !aborted && followUps.length) {
        const content = /** @type {string} */ (followUps.shift());
        awaitingResult = true;
        // O momento em que a assistente ACEITA a mensagem, e nao o momento em
        // que a pessoa a escreveu. O renderer segura o balao ate aqui: antes
        // ele o punha na conversa na hora, e o texto que ainda estava sendo
        // escrito continuava crescendo ACIMA dele, o que se le como resposta
        // cortada no meio.
        sendEvent(webContents, sessionId, 'follow-up-taken', { content });
        yield {
          type: 'user',
          message: { role: 'user', content },
          parent_tool_use_id: null,
          priority: 'next',
        };
        continue;
      }
      if (inputClosed || stalled) return;
      await new Promise((resolve) => { wakeInput = resolve; });
    }
  }

  const options: Record<string,unknown> = {
    pathToClaudeCodeExecutable: bin.exe,
    cwd,
    env,
    additionalDirectories,
    mcpServers,
    strictMcpConfig: true,
    // The built-in surface, as an ALLOWLIST, anything absent does not exist for
    // the model. MCP is untouched by this: mcp__aurora__* stays available and
    // keeps going through the renderer's card. See native_tools.js for why this
    // is not a blocklist.
    tools: NATIVE_TOOLS,
    disallowedTools: DISALLOWED_TOOLS,
    // Same posture as the legacy path: Aurora's renderer gates the MCP tools
    // (tool_runner → the Allow/Deny card) and native destructive tools are
    // disallowed above, so the CLI's own permission system is redundant here.
    //
    // No canUseTool: o `dontAsk` nega o que nao esta pre-aprovado sem consultar
    // ninguem. Se uma ferramenta nativa precisar de uma pessoa, ela fica
    // proibida aqui e vira uma ferramenta mcp__aurora__, que tem o card. A
    // excecao e a web, que nao tem como ser refeita: ela fica pre-aprovada, e
    // o gancho PreToolUse abaixo pergunta ao painel antes de cada uso
    // (cartao_da_web.ts); um "nao" do gancho vence a pre-aprovacao.
    permissionMode: PERMISSION_MODE,
    allowedTools: PRE_APROVADAS,
    hooks: ganchosDaWeb(webContents, toolBridge.runTool),
    // Nenhuma configuracao do disco (usuario, projeto, local): um `allow` em
    // ~/.claude/settings.json reabriria o que o `dontAsk` fecha.
    settingSources: [],
    includePartialMessages: true,
    abortController,
    ...(modelId && modelId !== 'default' ? { model: modelId } : {}),
    ...(effort ? { effort } : {}),
    ...(resumeId ? { resume: resumeId } : {}),
    // Small system prompts append to the CLI preset; the SDK control channel
    // has no argv limit, so unlike the legacy path there is no need to fold
    // large ones into the prompt body.
    ...(system ? { systemPrompt: { type: 'preset', preset: 'claude_code', append: system } } : {}),
    stderr: (data: string) => {
      // Surfaced only on failure paths; kept short.
      if (data) log.debug('[ai.claude-agent] stderr:', String(data).slice(0, 400));
    },
  };

  try {
    // Attempt loop (§18.5 item 4): a TRANSIENT failure (429/5xx/network)
    // before ANYTHING was emitted replays the whole turn after a
    // full-jitter backoff. Once a single event reached the renderer,
    // retrying would duplicate output, so anyEvent gates it off.
    for (let attempt = 1; ; attempt++) {
      // Fresh per-attempt turn state (invisible: nothing was emitted yet).
      fullText = ''; finished = false; stalled = false; anyEvent = false;
      seenToolCalls.clear(); toolUseNames.clear(); pendingTools.clear();
      // Fresh input channel per attempt (promptStream() is re-created below).
      // followUps is deliberately NOT cleared: a retry only happens when the
      // user has seen nothing, so anything they typed meanwhile still owes them
      // an answer and rides along on the replay.
      awaitingResult = false; inputClosed = false; wakeInput = null;
      armInactivity();
      try {
        activeQuery = sdk.query({ prompt: promptStream(), options });
        for await (const message of activeQuery) {
          handleMessage(message);
        }
        // Stream ended. If no `result` closed the turn, mirror the legacy
        // close-handler semantics.
        if (!finished) {
          if (aborted) {
            sendEvent(webContents, sessionId, 'aborted', { text: fullText });
          } else if (stalled) {
            sendEvent(webContents, sessionId, 'error', {
              message: 'Claude Code stopped responding (no output). Please try again.',
            });
          } else if (fullText) {
            sendEvent(webContents, sessionId, 'finish', { text: fullText, usage: null });
          } else {
            if (resumeId && conversationId) convSessions.delete(conversationId);
            sendEvent(webContents, sessionId, 'error', {
              message: 'Claude Code ended without a response.',
            });
          }
        }
        break;
      } catch (e) {
        const retryable = !finished && !aborted && !stalled && !anyEvent
          && attempt < TRANSIENT_MAX_ATTEMPTS && isTransientAiError(e);
        if (retryable) {
          const delayMs = backoffDelay(attempt);
          log.warn(`[ai.claude-agent] transient failure (attempt ${attempt}/${TRANSIENT_MAX_ATTEMPTS}) — retrying in ${delayMs}ms:`,
            e instanceof Error ? e.message : e);
          activeQuery = null;
          await sleep(delayMs);
          if (aborted) { sendEvent(webContents, sessionId, 'aborted', { text: fullText }); break; }
          continue;
        }
        if (!finished) {
          if (aborted) {
            sendEvent(webContents, sessionId, 'aborted', { text: fullText });
          } else if (stalled) {
            sendEvent(webContents, sessionId, 'error', {
              message: 'Claude Code stopped responding (no output). Please try again.',
            });
          } else {
            // A failed --resume usually means the CLI-side session is gone.
            if (resumeId && conversationId) convSessions.delete(conversationId);
            sendEvent(webContents, sessionId, 'error', {
              message: `Claude Code failed: ${e instanceof Error ? e.message : e}`,
            });
          }
        } else {
          log.warn('[ai.claude-agent] post-result stream error (ignored):',
            e instanceof Error ? e.message : e);
        }
        break;
      }
    }
  } finally {
    if (inactivityTimer) { clearTimeout(inactivityTimer); inactivityTimer = null; }
    if (stopTimer) { clearTimeout(stopTimer); stopTimer = null; }
    sessions.delete(sessionId);
  }
  return true;
}

export { tryStart };
