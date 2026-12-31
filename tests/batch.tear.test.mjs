import assert from 'node:assert/strict';
import { gen, property } from '@anomaly/tear/pbt';
import { propTest } from '@anomaly/tear/pbt/node';
import { runBatch } from '../src/batch.ts';

propTest(
  'batch processes in order, never overlaps and retries only failed files',
  { seed: 424242, maxRuns: 300, failureDir: 'none' },
  property(gen.array(gen.bool(), { minLength: 0, maxLength: 12 }), async outcomes => {
    const files = outcomes.map((fails, id) => ({ id, name: 'synthetic.jpg', fails }));
    const started = [];
    let active = 0;
    let maxActive = 0;

    const failed = await runBatch(files, async file => {
      started.push(file);
      active += 1;
      maxActive = Math.max(maxActive, active);
      try {
        // Yield without I/O so an accidental parallel batch would overlap.
        await Promise.resolve();
        if (file.fails) throw new Error('synthetic recognition failure');
      } finally {
        active -= 1;
      }
    });

    assert.deepEqual(started, files);
    assert.equal(active, 0);
    assert.equal(maxActive, files.length ? 1 : 0);
    const expectedFailed = files.filter(file => file.fails);
    assert.deepEqual(failed, expectedFailed);
    failed.forEach((file, index) => assert.strictEqual(file, expectedFailed[index]));

    const retried = [];
    assert.deepEqual(await runBatch(failed, async file => { retried.push(file); }), []);
    assert.deepEqual(retried, expectedFailed);
  }),
);
