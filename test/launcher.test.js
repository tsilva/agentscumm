import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
test('retired backend rejects both unmanaged and formerly managed launches', () => {
  for (const env of [{ PATH: '' }, { PATH: '', SCUMMBENCH_MANAGED: '1' }]) {
    const result = spawnSync(process.execPath, ['src/server.js'], { cwd: root, env, encoding: 'utf8', timeout: 5000 });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /internal AgentSCUMM backend is retired/);
  }
});
