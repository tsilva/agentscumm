#!/usr/bin/env node
// Public launcher. All gameplay and mechanical MCP traffic goes through
// ScummBench, which connects directly to the ScummWEB backbone.
import { execFileSync, spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Identify the launcher at startup, independently of the MCP host's cwd.
// The gameplay preflight is still responsible for checking the clean revision.
const root = fileURLToPath(new URL('../', import.meta.url));
const { name, version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const player = { name, version, commit_id: null, dirty: null };
try {
  const git = (...args) => execFileSync('git', ['-C', root, ...args],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  player.commit_id = git('rev-parse', '--verify', 'HEAD');
  player.dirty = Boolean(git('status', '--porcelain', '--untracked-files=normal'));
} catch { /* Missing Git provenance stays unknown. */ }
const child = spawn('scummbench', ['mcp', '--', ...process.argv.slice(2)], {
  stdio: 'inherit', env: { ...process.env, SCUMMBENCH_PLAYER: JSON.stringify(player) },
});
let spawnFailed = false;
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
child.once('error', () => {
  spawnFailed = true;
  process.stderr.write('ScummBench is required. Install its checkout with uv tool install --editable /path/to/scummbench. No direct backend fallback is allowed.\n');
  process.exitCode = 1;
});
child.once('close', (code, signal) => { process.exitCode = spawnFailed ? 1 : code ?? (signal === 'SIGINT' ? 130 : 1); });
