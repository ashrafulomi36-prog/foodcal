import test from 'node:test';
import assert from 'node:assert';
import { litTicks } from '../.test-build/progress.mjs';
test('rim ticks are clamped', () => {
  assert.equal(litTicks(0, 2000), 0);
  assert.equal(litTicks(1000, 2000), 24);
  assert.equal(litTicks(3000, 2000), 48);
  assert.equal(litTicks(100, 0), 0);
});
