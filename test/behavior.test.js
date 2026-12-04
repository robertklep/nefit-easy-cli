const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const bin = require.resolve('../bin/easy');

test('easy reports its installed version and rejects missing credentials', () => {
  const run = (...args) => spawnSync(process.execPath, [bin, ...args], { encoding: 'utf8', env: { ...process.env, NEFIT_SERIAL_NUMBER: '', NEFIT_ACCESS_KEY: '', NEFIT_PASSWORD: '' } });
  assert.equal(run('--version').stdout.trim(), require('../package.json').version);
  const status = run('status');
  assert.equal(status.status, 1);
  assert.match(status.stderr, /missing password/);
});
