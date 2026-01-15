import type { QBitInject, QBitMetadata, CollapseFn } from './interfaces/index.ts';

import { secureRandomBool } from './secure-random-bool.ts';
import { Entanglement } from '../entanglement/index.ts';

export class QBit {
    static #entanglement = new Entanglement<QBitMetadata, QBit>();

    static createEntangled(
        options: {
            metadata: QBitMetadata;
            collapseFns: CollapseFn[];
        },
        inject?: QBitInject
    ): QBit[] {
        const { metadata, collapseFns } = options;
        if (isNaN(metadata.bias) || metadata.bias < 0 || metadata.bias > 1) {
            throw new Error(`The bias must be between 0 and 1`);
        }

        const qbits = collapseFns.map(x => new QBit(x, inject));
        QBit.#entanglement.set(metadata, qbits);
        return qbits;
    }

    #inject: Required<QBitInject>;
    #collapseFn: CollapseFn;

    #value?: boolean;
    get value(): boolean {
        if (typeof this.#value !== 'boolean') {
            const system = QBit.#entanglement.get(this);
            if (!system) {
                throw new Error('The QBit isn\'t inside of a entanglement system');
            }

            const { metadata, items } = system;
            const basis = this.#inject.secureRandomBool(metadata.bias);
            this.#value = this.#collapseFn(basis);
            items?.forEach(x => {
                if (x !== this && !x.collapsed) {
                    x.#value = x.#collapseFn(basis);
                }
            });
        }

        return this.#value;
    }

    get collapsed(): boolean {
        return typeof this.#value === 'boolean';
    }

    constructor(
        collapseFn: CollapseFn,
        inject?: QBitInject
    ) {
        this.#collapseFn = collapseFn;
        this.#inject = {
            secureRandomBool:   inject?.secureRandomBool?.bind(inject) ?? secureRandomBool
        };
    }

    entangle(meta: QBitMetadata, items: QBit[]): QBit {
        QBit.#entanglement.set(meta, items);
        return this;
    }
}