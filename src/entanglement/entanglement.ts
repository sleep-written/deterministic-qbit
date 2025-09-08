import type { UUID } from 'node:crypto';
import { randomUUID } from 'node:crypto';

export class Entanglement<T> {
    #data = new Map<UUID, Set<T>>();

    #newUUID(): UUID {
        let uuid: UUID;
        do {
            uuid = randomUUID();
        } while(this.#data.has(uuid));
        return uuid;
    }

    #getUUID(obj: T): UUID | null {
        for (const [ uuid, set ] of this.#data.entries()) {
            if (set.has(obj)) {
                return uuid;
            }
        }

        return null;
    }

    getEntangled(obj: T): T[] | null {
        const uuid = this.#getUUID(obj);
        if (typeof uuid !== 'string') {
            return null;
        }

        const data = this.#data.get(uuid);
        return data instanceof Set
        ?   Array.from(data)
        :   null;
    }

    entangle(a: T, b: T, ...others: T[]): T[];
    entangle(...obj: [ T, T, ...T[] ]): T[] {
        const data = new Set<T>();
        const uuid = this.#newUUID();
        for (const o of obj) {
            const innerUUID = this.#getUUID(o);
            if (typeof innerUUID === 'string') {
                const innerData = this.#data.get(innerUUID);
                this.#data.delete(innerUUID);
                innerData?.forEach(x => data.add(x));
            } else {
                data.add(o);
            }
        }

        this.#data.set(uuid, data);
        return Array.from(data);
    }

    untangle(a: T, ...other: T[]): void;
    untangle(...obj: [ T, ...T[] ]): void {
        for (const o of obj) {
            const uuid = this.#getUUID(o);
            if (typeof uuid === 'string') {
                this.#data
                    ?.get(uuid)
                    ?.delete(o);
            }
        }
    }
}