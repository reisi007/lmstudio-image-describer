import test from 'node:test';
import assert from 'node:assert/strict';
import { runBatch } from '../src/batch.ts';

test('failed files can be retried without repeating successes', async () => {
  const successes = [];
  const failed = await runBatch(['first.jpg', 'second.jpg'], async file => {
    if (file === 'second.jpg') throw new Error('mock recognition failure');
    successes.push(file);
  });
  assert.deepEqual(successes, ['first.jpg']);
  assert.deepEqual(failed, ['second.jpg']);
  assert.deepEqual(await runBatch(failed, async file => { successes.push(file); }), []);
  assert.deepEqual(successes, ['first.jpg', 'second.jpg']);
});
