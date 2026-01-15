import type { EntanglementSystem } from './interfaces/index.ts';

export class Entanglement<M, T> {
    #systems = new Map<T, EntanglementSystem<M, T>>;

    set(metadata: M, items: T[]): void {
        const system: EntanglementSystem<M, T> = {
            metadata,
            items: new Set()
        };

        for (const item of items) {
            if (this.#systems.has(item)) {
                this.#systems.get(item)?.items?.forEach(x => system.items.add(x));
            } else {
                system.items.add(item);
            }

            this.#systems.set(item, system);
        }
    }

    get(item: T): EntanglementSystem<M, T> | undefined {
        return this.#systems.get(item);
    }

    delete(item: T): void {
        const system = this.#systems.get(item);
        if (system) {
            system.items.delete(item);
            if (system.items.size === 0) {
                this.#systems.delete(item);
            }
        }
    }
}