import { Entanglement } from './entanglement.ts';
import test from 'node:test';

test('Entangle integers', (t: test.TestContext) => {
    const entanglement = new Entanglement<null, number>();
    entanglement.set(null, [ 2, 3, 4, 5 ]);
    entanglement.set(null, [ 7, 8, 9 ]);
    entanglement.set(null, [ 0, 1 ]);

    t.assert.deepStrictEqual(Array.from(entanglement.get(4)?.items ?? []), [ 2, 3, 4, 5 ]);
    t.assert.deepStrictEqual(Array.from(entanglement.get(8)?.items ?? []), [ 7, 8, 9 ]);
    t.assert.deepStrictEqual(Array.from(entanglement.get(1)?.items ?? []), [ 0, 1 ]);

    entanglement.set(null, [ 1, 8 ]);
    t.assert.deepStrictEqual(Array.from(entanglement.get(8)?.items ?? []), [ 0, 1, 7, 8, 9 ]);
});