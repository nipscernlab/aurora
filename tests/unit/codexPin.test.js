// The Codex CLI and its SDK have to be the same version.
//
// @openai/codex-sdk declares the exact @openai/codex it was written for. When
// package.json asks for another one, npm installs a second CLI inside the SDK,
// the installer leaves it out (package.json, build.files), and AURORA drives
// one version of the CLI with an SDK made for another. Nothing else fails.
//
// check-pinned-versions.js compares the CLI with main/ai/cli_manifest.json and
// never looks at the SDK, so a Dependabot pull request with only the SDK was
// green and the automatic merge took it (#408). The `codex` group of
// .github/dependabot.yml brings both together, but a security update is not
// grouped, and the two packages are published some minutes apart.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const lock = JSON.parse(readFileSync(join(REPO_ROOT, 'package-lock.json'), 'utf8')).packages;

describe('Codex CLI and SDK', () => {
    it('are locked at the same version', () => {
        const cli = lock['node_modules/@openai/codex'].version;
        const sdk = lock['node_modules/@openai/codex-sdk'];
        const fix = 'Update @openai/codex and @openai/codex-sdk together, '
            + 'then run `node scripts/sync-cli-manifest.js`.';
        expect(sdk.dependencies['@openai/codex'], `the CLI the SDK asks for. ${fix}`).toBe(cli);
        expect(sdk.version, `the SDK version. ${fix}`).toBe(cli);
    });
});
