#!/usr/bin/env node
// Public launcher. All gameplay and mechanical MCP traffic goes through
// ScummBench, which connects directly to the ScummWEB backbone.
import { execFileSync, spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { once } from 'node:events';
import { usageReporter } from './codex-usage.js';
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
const report = usageReporter();
const { CODEX_HOME, CODEX_THREAD_ID, ...environment } = process.env;
const child = spawn('scummbench', ['mcp', '--', ...process.argv.slice(2)], {
  stdio: ['pipe', 'inherit', 'inherit'], env: { ...environment, SCUMMBENCH_PLAYER: JSON.stringify(player) },
});
let spawnFailed = false;
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
child.once('error', () => {
  spawnFailed = true;
  process.stderr.write('ScummBench is required. Install its checkout with uv tool install --editable /path/to/scummbench. No direct backend fallback is allowed.\n');
  process.exitCode = 1;
});
child.once('close', (code, signal) => { process.exitCode = spawnFailed ? 1 : code ?? (signal === 'SIGINT' ? 130 : 1); });

// Preserve line ordering and backpressure. The gateway still owns every MCP
// response, cancellation and session transition, including worker reloads.
const input = createInterface({ input: process.stdin });
child.once('close', () => { input.close(); process.stdin.destroy(); });
child.stdin.on('error', () => { input.close(); process.stdin.destroy(); });
try {
  for await (const line of input) {
    let request;
    try { request = JSON.parse(line); } catch { /* Let the gateway handle malformed input. */ }
    await report(request);
    if (!child.stdin.write((request ? JSON.stringify(request) : line) + '\n')) await once(child.stdin, 'drain');
  }
} catch {
  process.exitCode = 1;
} finally {
  child.stdin.end();
}
