const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../web/index.html'), 'utf8');
const worker = fs.readFileSync(path.join(__dirname, '../web/miner-worker.js'), 'utf8');

test('wallet operations remain disabled', () => {
  assert.match(html, /WALLET_OPERATIONS_ENABLED = false/);
  assert.match(html, /function walletOperationsDisabled\(\)/);
});

test('proof and light-client verification fail closed', () => {
  assert.match(html, /WASM verification disabled/);
  assert.match(html, /Light-client checkpoint verification is disabled/);
  assert.match(html, /Proof verification unavailable/);
});

test('browser mining worker is disabled', () => {
  assert.match(worker, /disabled/i);
  assert.doesNotMatch(worker, /fetch\(/);
});

test('fabricated network metrics and reward claims are absent', () => {
  for (const claim of [
    '50 ONRS',
    '0.001 ONRS',
    'QTPS',
    'MAX_REORG_DEPTH',
    'Post-Quantum Safe',
    'Verified Block Range',
    '1,900,000 ONRS',
    '24.50 MH/s'
  ]) {
    assert.equal(html.includes(claim), false, `unexpected unsupported claim: ${claim}`);
  }
});
