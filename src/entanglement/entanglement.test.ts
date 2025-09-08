import { assertEquals } from '@std/assert';
import { Entanglement } from './entanglement.ts';

Deno.test('Check entanglement with numbers', () => {
    const entanglement = new Entanglement<number>();
    entanglement.entangle(1, 2, 3);
    entanglement.entangle(4, 5, 6);
    entanglement.entangle(7, 8, 9);

    assertEquals(entanglement.getEntangled(1), [ 1, 2, 3 ]);
    assertEquals(entanglement.getEntangled(2), [ 1, 2, 3 ]);
    assertEquals(entanglement.getEntangled(3), [ 1, 2, 3 ]);

    assertEquals(entanglement.getEntangled(4), [ 4, 5, 6 ]);
    assertEquals(entanglement.getEntangled(5), [ 4, 5, 6 ]);
    assertEquals(entanglement.getEntangled(6), [ 4, 5, 6 ]);

    assertEquals(entanglement.getEntangled(7), [ 7, 8, 9 ]);
    assertEquals(entanglement.getEntangled(8), [ 7, 8, 9 ]);
    assertEquals(entanglement.getEntangled(9), [ 7, 8, 9 ]);

    assertEquals(entanglement.getEntangled(333), null);
    assertEquals(entanglement.getEntangled(666), null);
    assertEquals(entanglement.getEntangled(999), null);
});

Deno.test('Remove entanglement with numbers', () => {
    const entanglement = new Entanglement<number>();
    entanglement.entangle(1, 2, 3);
    entanglement.entangle(4, 5, 6);
    entanglement.entangle(7, 8, 9);
    entanglement.untangle(1, 5, 9);

    assertEquals(entanglement.getEntangled(1), null);
    assertEquals(entanglement.getEntangled(2), [ 2, 3 ]);
    assertEquals(entanglement.getEntangled(3), [ 2, 3 ]);

    assertEquals(entanglement.getEntangled(4), [ 4, 6 ]);
    assertEquals(entanglement.getEntangled(5), null);
    assertEquals(entanglement.getEntangled(6), [ 4, 6 ]);

    assertEquals(entanglement.getEntangled(7), [ 7, 8 ]);
    assertEquals(entanglement.getEntangled(8), [ 7, 8 ]);
    assertEquals(entanglement.getEntangled(9), null);

    assertEquals(entanglement.getEntangled(333), null);
    assertEquals(entanglement.getEntangled(666), null);
    assertEquals(entanglement.getEntangled(999), null);
});

Deno.test('Check entanglement with numbers (cross reference)', () => {
    const entanglement = new Entanglement<number>();
    entanglement.entangle(1, 2, 3);
    entanglement.entangle(4, 5, 6);
    entanglement.entangle(7, 8, 9);
    entanglement.entangle(2, 5);

    assertEquals(entanglement.getEntangled(1), [ 1, 2, 3, 4, 5, 6 ]);
    assertEquals(entanglement.getEntangled(2), [ 1, 2, 3, 4, 5, 6 ]);
    assertEquals(entanglement.getEntangled(3), [ 1, 2, 3, 4, 5, 6 ]);
    assertEquals(entanglement.getEntangled(4), [ 1, 2, 3, 4, 5, 6 ]);
    assertEquals(entanglement.getEntangled(5), [ 1, 2, 3, 4, 5, 6 ]);
    assertEquals(entanglement.getEntangled(6), [ 1, 2, 3, 4, 5, 6 ]);

    assertEquals(entanglement.getEntangled(7), [ 7, 8, 9 ]);
    assertEquals(entanglement.getEntangled(8), [ 7, 8, 9 ]);
    assertEquals(entanglement.getEntangled(9), [ 7, 8, 9 ]);

    assertEquals(entanglement.getEntangled(333), null);
    assertEquals(entanglement.getEntangled(666), null);
    assertEquals(entanglement.getEntangled(999), null);
});

Deno.test('Remove entanglement with numbers (cross reference)', () => {
    const entanglement = new Entanglement<number>();
    entanglement.entangle(1, 2, 3);
    entanglement.entangle(4, 5, 6);
    entanglement.entangle(7, 8, 9);
    entanglement.entangle(2, 5);
    entanglement.untangle(1, 5, 9);

    assertEquals(entanglement.getEntangled(1), null);
    assertEquals(entanglement.getEntangled(2), [ 2, 3, 4, 6 ]);
    assertEquals(entanglement.getEntangled(3), [ 2, 3, 4, 6 ]);
    assertEquals(entanglement.getEntangled(4), [ 2, 3, 4, 6 ]);
    assertEquals(entanglement.getEntangled(5), null);
    assertEquals(entanglement.getEntangled(6), [ 2, 3, 4, 6 ]);

    assertEquals(entanglement.getEntangled(7), [ 7, 8 ]);
    assertEquals(entanglement.getEntangled(8), [ 7, 8 ]);
    assertEquals(entanglement.getEntangled(9), null);

    assertEquals(entanglement.getEntangled(333), null);
    assertEquals(entanglement.getEntangled(666), null);
    assertEquals(entanglement.getEntangled(999), null);
});

Deno.test('Entanglement numbers to string', () => {
    const entanglement = new Entanglement<number>();
    entanglement.entangle(1, 2, 3);
    entanglement.entangle(4, 5, 6);
    entanglement.entangle(7, 8, 9);

    assertEquals(
        entanglement.toString(),
        `Entanglement([ 1, 2, 3 ], [ 4, 5, 6 ], [ 7, 8, 9 ])`
    );
});
