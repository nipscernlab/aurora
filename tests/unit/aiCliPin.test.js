// Each AI CLI and its SDK have to be the versions made for each other.
//
// Codex and Claude come in two packages: the CLI, which AURORA downloads on
// demand, and the SDK that drives it. Each SDK says which CLI it was made for:
// @openai/codex-sdk depends on one exact @openai/codex, and
// @anthropic-ai/claude-agent-sdk has `claudeCodeVersion` in its package.json.
// Nothing else fails when they differ, and AURORA then drives one version of
// the CLI with an SDK made for another.
//
// check-pinned-versions.js compares each CLI with main/ai/cli_manifest.json and
// never looks at the SDK, so a Dependabot pull request with only the SDK was
// green and the automatic merge took it (#408, #415). The `codex` and `claude`
// groups of .github/dependabot.yml bring each pair together, but a security
// update is not grouped, and the two packages of a pair are published some
// minutes apart.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const installed = (name) =>
    JSON.parse(readFileSync(join(REPO_ROOT, 'node_modules', name, 'package.json'), 'utf8'));
const FIX = 'Update both together, then run `node scripts/sync-cli-manifest.js`.';

describe('AI CLI and SDK versions', () => {
    it('the Codex SDK asks for the Codex CLI that is installed', () => {
        const asked = installed('@openai/codex-sdk').dependencies['@openai/codex'];
        expect(asked, FIX).toBe(installed('@openai/codex').version);
    });

    it('the Claude SDK was made for the Claude Code that is installed', () => {
        const asked = installed('@anthropic-ai/claude-agent-sdk').claudeCodeVersion;
        expect(asked, FIX).toBe(installed('@anthropic-ai/claude-code').version);
    });
});
