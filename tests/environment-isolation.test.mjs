import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');

test('Production service worker only deletes Production shell caches', () => {
  const sw = read('../sw.js');
  assert.match(sw, /key\.startsWith\('dls60-umpire-shell-'\)/);
  assert.doesNotMatch(sw, /key\.startsWith\('dls60-umpire-'\)/);
});

test('Development and Production saved-match storage keys are isolated', () => {
  const devApp = read('../../dls60-umpire-dev/app.js');
  const prodApp = read('../../dls60-umpire/app.js');
  assert.match(devApp, /const STORAGE_KEY = 'dls60-umpire-dev-saved-v1';/);
  assert.match(prodApp, /const STORAGE_KEY = 'dls60-umpire-saved-v1';/);
  assert.doesNotMatch(devApp, /const STORAGE_KEY = 'dls60-umpire-saved-v1';/);
});
