import test from 'node:test';
import assert from 'node:assert/strict';
import { advance, begin } from './practice.mjs';
test('missed cards return and mastered cards leave the queue', () => {
  const base = begin(['one', 'two']);
  const afterMiss = advance(base, false);
  assert.deepEqual(afterMiss.queue, ['two', 'one']);
  const done = advance(advance(afterMiss, true), true);
  assert.deepEqual(done, { queue: [], mastered: 2, retries: 1 });
  assert.deepEqual(advance(done, true), done);
  assert.deepEqual(base.queue, ['one', 'two']);
});
