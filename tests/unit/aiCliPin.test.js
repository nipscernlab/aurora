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
import { readdirSync, readFileSync, statSync } from 'node:fs';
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

// The Components page says how much each CLI downloads and takes on disk. The
// numbers lived in the page's code and stayed behind when the pinned versions
// moved (#426): 90 MB on the card, 169 MB on the wire.
describe('AI CLI sizes', () => {
    const manifest = JSON.parse(readFileSync(join(REPO_ROOT, 'main', 'ai', 'cli_manifest.json'), 'utf8'));
    const entries = ['claude', 'codex'].map((kind) => [kind, manifest[kind].platforms['win32:x64']]);
    const howTo = (e) => `Measure ${e.pkg} ${e.version} and write both sizes, in millions of bytes, and medidoEm in `
        + `main/ai/cli_manifest.json. Download: \`curl -s -r 0-0 -D - -o NUL ${e.tarball}\`, the total in `
        + 'Content-Range. Disk: the size of the package folder in node_modules.';
    const sizeOf = (dir) => readdirSync(dir, { withFileTypes: true }).reduce((sum, item) => {
        const file = join(dir, item.name);
        return sum + (item.isDirectory() ? sizeOf(file) : statSync(file).size);
    }, 0);

    it.each(entries)('%s: measured at the pinned version', (_kind, entry) => {
        expect(entry.medidoEm, howTo(entry)).toBe(entry.version);
        expect(entry.downloadMB).toBeGreaterThan(0);
    });

    // The platform package is an optional dependency, installed only on Windows.
    it.skipIf(process.platform !== 'win32').each(entries)('%s: the disk size is the real one', (_kind, entry) => {
        const real = sizeOf(join(REPO_ROOT, 'node_modules', entry.pkg)) / 1e6;
        expect(Math.abs(real - entry.tamanhoMB), `${real.toFixed(1)} MB on disk. ${howTo(entry)}`).toBeLessThan(1);
    });
});
