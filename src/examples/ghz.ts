import { QBit } from '../qbit/index.ts';

const qbits = QBit
    .createEntangled({
        metadata: { bias: .5 },
        collapseFns: [
            b =>  b,
            b =>  b,
            b =>  b,
            b => !b,
        ]
    })
    .map(x => x.value);

console.log('Example GHZ:');
console.log('-----------------');
console.log('q1 value ->', qbits[0]);
console.log('q2 value ->', qbits[1]);
console.log('q3 value ->', qbits[2]);
console.log('q4 value ->', qbits[3]);

const parity = qbits.reduce((a, b) => a !== b, false);
console.log('-----------------');
console.log('Parity   ->', parity);
console.log();