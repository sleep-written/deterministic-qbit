import { QBit } from './qbit.ts';
import test from 'node:test';

test('Create QBits', (t: test.TestContext) => {
    const [ q1, q2, q3, q4 ] = QBit.createEntangled({
        metadata: { bias: 1 },
        collapseFns: [
            b =>  b,
            b => !b,
            b => !b,
            b => !b,
        ]
    });

    t.assert.strictEqual(q1.collapsed, false);
    t.assert.strictEqual(q2.collapsed, false);
    t.assert.strictEqual(q3.collapsed, false);
    t.assert.strictEqual(q4.collapsed, false);

    t.assert.strictEqual(q1.value, true);
    t.assert.strictEqual(q2.value, false);
    t.assert.strictEqual(q3.value, false);
    t.assert.strictEqual(q4.value, false);

    t.assert.strictEqual(q1.collapsed, true);
    t.assert.strictEqual(q2.collapsed, true);
    t.assert.strictEqual(q3.collapsed, true);
    t.assert.strictEqual(q4.collapsed, true);
});