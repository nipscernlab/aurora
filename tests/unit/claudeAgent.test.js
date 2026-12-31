/**
 * main/ai/claude_agent: o motor do Agent SDK da Aurora Intelligence. Aqui so a
 * contencao do turno, que e o que o SDK recebe nas opcoes do query(): o modo
 * de permissao, o que vai pre-aprovado, as configuracoes do disco e as pastas.
 *
 * O SDK e trocado por um falso que anota as opcoes e nao lanca processo
 * nenhum; a ponte MCP tambem e falsa, para nao abrir porta.
 */

import { describe, expect, it, vi, beforeEach } from 'vitest';

const sdk = vi.hoisted(() => ({ chamadas: [], antes: [], fabrica: null }));
vi.mock('@anthropic-ai/claude-agent-sdk', () => ({
  query: vi.fn(({ prompt, options }) => {
    sdk.chamadas.push(options);
    if (sdk.fabrica) return sdk.fabrica(prompt, options);
    return (async function* () {
      yield* sdk.antes;
      yield { type: 'result', subtype: 'success', result: 'pronto', usage: {}, total_cost_usd: 0, session_id: 'sess-1' };
    })();
  }),
}));
const ponte = vi.hoisted(() => ({ falha: null }));
vi.mock('../../main/ai/aurora_mcp_server.js', () => ({
  default: {
    ensureStarted: vi.fn(async () => { if (ponte.falha) throw ponte.falha; return 'http://127.0.0.1:5999/mcp/7'; }),
  },
}));
vi.mock('electron-log', () => ({ default: { info() {}, warn() {}, error() {}, debug() {} } }));

import { tryStart } from '../../main/ai/claude_agent.ts';

const janela = { id: 7, isDestroyed: () => false, send: () => {} };
const host = () => ({
  sendEvent: vi.fn(),
  convSessions: new Map(),
  sessions: new Map(),
  addUsage: vi.fn(),
  setRateLimit: vi.fn(),
  workspaceDir: () => 'C:\\proj',
});
const turno = () => ({
  sessionId: `s-${Math.random()}`,
  messages: [{ role: 'user', content: 'oi' }],
  bin: { exe: 'C:\\fake\\claude.exe', viaShim: false },
});

beforeEach(() => { sdk.chamadas.length = 0; sdk.antes = []; sdk.fabrica = null; ponte.falha = null; });

describe('claude_agent: resultado de ferramenta', () => {
  it('o envelope MCP vira o texto do chip, so com os blocos de texto', async () => {
    sdk.antes = [
      { type: 'assistant', message: { content: [{ type: 'tool_use', id: 't1', name: 'mcp__aurora__compile_all', input: {} }] } },
      { type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 't1', content: [
        { type: 'text', text: 'compilou' }, { type: 'image' }, null, { type: 'text', text: 'sem erro' },
      ] }] } },
    ];
    const h = host();
    await tryStart(turno(), janela, h);
    const resultado = h.sendEvent.mock.calls.find((c) => c[2] === 'tool-result');
    expect(resultado[3].result).toEqual({ ok: true, content: 'compilou\nsem erro' });
  });
});

describe('claude_agent: parar o turno', () => {
  const texto = (t) => ({ type: 'stream_event', event: { type: 'content_block_delta', delta: { type: 'text_delta', text: t } } });
  const resultado = { type: 'result', subtype: 'error_during_execution', is_error: true, usage: { input_tokens: 3, output_tokens: 4 }, total_cost_usd: 0.5 };

  /** Um query() que escreve "meio" e espera: `mandar` entrega, `acabar` fecha. */
  function respostaPresa(extra) {
    const fila = [texto('meio')];
    let acorda = () => {};
    let fim = false;
    const q = (async function* () {
      for (;;) {
        while (fila.length) yield fila.shift();
        if (fim) return;
        await new Promise((r) => { acorda = r; });
      }
    })();
    const mandar = (...m) => { fila.push(...m); acorda(); };
    const acabar = () => { fim = true; acorda(); };
    return Object.assign(q, { mandar, acabar }, extra);
  }

  /** Comeca o turno, espera o primeiro texto e para, como o claude_code faz. */
  async function pararNoMeio(q, h = host()) {
    let entrada;
    sdk.fabrica = (prompt) => { entrada = prompt; return q; };
    const p = turno();
    const fim = tryStart(p, janela, h);
    await vi.waitFor(() => expect(h.sendEvent).toHaveBeenCalledWith(janela, p.sessionId, 'text-delta', { delta: 'meio' }));
    const s = h.sessions.get(p.sessionId);
    const parar = () => { s.markAborted(); s.stop(); };
    parar();
    return { h, s, fim, parar, entrada, tipos: () => h.sendEvent.mock.calls.map((c) => c[2]) };
  }

  it('interrompe pela CLI: o texto que ainda chega nao aparece, e o uso conta', async () => {
    const q = respostaPresa({ close: vi.fn() });
    q.interrupt = vi.fn(async () => { q.mandar(texto(' tarde'), resultado); });
    const { h, fim, entrada, tipos, s } = await pararNoMeio(q);
    expect(s.pushUserMessage('outra')).toBe(false);
    // A entrada so fecha com o `result`: e por ela que o pedido chega a CLI.
    await entrada.next();
    expect((await entrada.next()).done).toBe(true);
    q.acabar();
    await fim;
    expect(tipos()).toEqual(['text-delta', 'aborted']);
    expect(h.sendEvent.mock.calls.at(-1)[3]).toEqual({ text: 'meio' });
    expect(h.addUsage).toHaveBeenCalledExactlyOnceWith(7, 0.5);
    expect(q.close).not.toHaveBeenCalled();
    expect(sdk.chamadas[0].abortController.signal.aborted).toBe(false);
  });

  it('CLI que nao confirma e fechada depois do prazo, e parar de novo nao repete o pedido', async () => {
    const q = respostaPresa({ interrupt: vi.fn(() => new Promise(() => {})) });
    q.close = vi.fn(() => q.acabar());
    const inicio = Date.now();
    const { fim, parar, tipos } = await pararNoMeio(q);
    parar();
    expect(q.close).not.toHaveBeenCalled();
    await fim;
    expect(Date.now() - inicio).toBeGreaterThanOrEqual(900);
    expect(q.interrupt).toHaveBeenCalledTimes(1);
    expect(q.close).toHaveBeenCalledTimes(1);
    expect(tipos()).toEqual(['text-delta', 'aborted']);
    expect(sdk.chamadas[0].abortController.signal.aborted).toBe(true);
  });

  it('interrupcao recusada fecha na hora', async () => {
    const q = respostaPresa({ interrupt: vi.fn(async () => { throw new Error('sem canal'); }) });
    q.close = vi.fn(() => q.acabar());
    const { fim, tipos } = await pararNoMeio(q);
    await vi.waitFor(() => expect(q.close).toHaveBeenCalled(), { timeout: 500 });
    await fim;
    expect(tipos()).toEqual(['text-delta', 'aborted']);
  });

  it('parar na espera entre duas tentativas nao comeca a segunda', async () => {
    const interrupt = vi.fn();
    sdk.fabrica = () => ({ [Symbol.asyncIterator]: () => ({ next: async () => { throw new Error('529 overloaded'); } }), interrupt });
    const h = host();
    const p = turno();
    const fim = tryStart(p, janela, h);
    const s = h.sessions.get(p.sessionId) ?? await vi.waitFor(() => {
      expect(h.sessions.has(p.sessionId)).toBe(true);
      return h.sessions.get(p.sessionId);
    });
    await vi.waitFor(() => expect(sdk.chamadas).toHaveLength(1));
    await new Promise((r) => setTimeout(r, 0));   // a falha ja virou espera
    s.markAborted(); s.stop();
    await fim;
    expect(sdk.chamadas).toHaveLength(1);
    expect(interrupt).not.toHaveBeenCalled();   // a tentativa que falhou ja acabou
    expect(h.sendEvent.mock.calls.map((c) => c[2])).toEqual(['aborted']);
  });

  it('SDK sem interrupt: aborta pelo controlador', async () => {
    const q = respostaPresa({});
    const { fim, tipos } = await pararNoMeio(q);
    expect(sdk.chamadas[0].abortController.signal.aborted).toBe(true);
    q.acabar();
    await fim;
    expect(tipos()).toEqual(['text-delta', 'aborted']);
  });
});

describe('claude_agent: contencao do turno', () => {
  it('dontAsk, so o pre-aprovado, sem configuracao do disco e sem bypass', async () => {
    expect(await tryStart(turno(), janela, host())).toBe(true);
    const [o] = sdk.chamadas;
    expect(o.permissionMode).toBe('dontAsk');
    expect(o.allowedTools).toEqual(['WebFetch', 'WebSearch', 'TodoWrite', 'ToolSearch', 'mcp__aurora']);
    expect(o.settingSources).toEqual([]);
    expect(o.allowDangerouslySkipPermissions).toBeUndefined();
    expect(o.tools).toEqual(['Read', 'Glob', 'Grep', 'WebFetch', 'WebSearch', 'TodoWrite', 'ToolSearch']);
    expect(o.disallowedTools).toEqual(expect.arrayContaining(['Bash', 'Edit', 'Write']));
    // As pastas onde Read, Glob e Grep valem: o projeto e os anexos.
    expect(o.additionalDirectories[0]).toBe('C:\\proj');
    expect(o.mcpServers).toEqual({ aurora: { type: 'http', url: 'http://127.0.0.1:5999/mcp/7' } });
  });

  it('a web pre-aprovada passa pelo gancho do cartao, que pergunta a janela do turno', async () => {
    await tryStart(turno(), janela, host());
    const [o] = sdk.chamadas;
    const [m] = o.hooks.PreToolUse;
    expect(m.matcher).toBe('WebFetch|WebSearch');
    expect(m.timeout).toBeGreaterThan(120);
    // Sem o painel do lado de la, o tool_bridge responde ok:false, e o gancho nega.
    const r = await m.hooks[0]({ tool_name: 'WebFetch', tool_input: { url: 'https://x.org' } });
    expect(r.hookSpecificOutput.permissionDecision).toBe('deny');
  });

  it('sem a ponte MCP, a mesma contencao, so sem o servidor', async () => {
    ponte.falha = new Error('porta ocupada');
    expect(await tryStart(turno(), janela, host())).toBe(true);
    const [o] = sdk.chamadas;
    expect(o.mcpServers).toEqual({});
    expect(o.permissionMode).toBe('dontAsk');
    expect(o.tools).not.toContain('Bash');
  });
});
