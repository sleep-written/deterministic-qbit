export class Entanglement<T> {
    #ids = new Map<T, bigint>();
    #links = new Map<bigint, Set<T>>();
    #lastId = 0n;

    getEntangled(obj: T): T[] | null {
        const id = this.#ids.get(obj);
        if (id === undefined) {
            return null;
        }

        const set = this.#links.get(id);
        return set
        ?   Array.from(set)
        :   null;
    }

    entangle(a: T, b: T, ...others: T[]): T[];
    entangle(...objs: [T, T, ...T[]]): T[] {
        const ids = new Set<bigint>();
        for (const o of objs) {
            const id = this.#ids.get(o);
            if (id !== undefined) {
                ids.add(id);
            }
        }

        let targetId: bigint;
        let targetSet: Set<T> | undefined;
        if (ids.size > 0) {
            targetId = Array
                .from(ids)
                .reduce(
                    (best, cur) => {
                        const b = this.#links.get(best)?.size ?? 0;
                        const c = this.#links.get(cur)?.size ?? 0;
                        return c > b ? cur : best;
                    },
                    ids.values().next().value!
                );

            targetSet = this.#links.get(targetId) ?? new Set<T>();
            this.#links.set(targetId, targetSet);
        } else {
            targetId = this.#links.has(this.#lastId)
            ?   ++this.#lastId
            :   this.#lastId;

            targetSet = new Set<T>();
            this.#links.set(targetId, targetSet);
        }

        for (const id of ids) {
            if (id === targetId) {
                continue;
            }

            const src = this.#links.get(id);
            if (!src) {
                continue;
            }

            for (const x of src) {
                if (!targetSet.has(x)) {
                    targetSet.add(x);
                }

                this.#ids.set(x, targetId);
            }

            this.#links.delete(id);
        }

        for (const o of objs) {
            if (!targetSet.has(o)) {
                targetSet.add(o);
            }

            this.#ids.set(o, targetId);
        }

        return Array.from(targetSet);
    }

    untangle(a: T, ...others: T[]): void;
    untangle(...objs: [T, ...T[]]): void {
        for (const o of objs) {
            const id = this.#ids.get(o);
            if (id === undefined) {
                continue;
            }

            this.#ids.delete(o);
            const set = this.#links.get(id);
            if (!set) {
                continue;
            }

            set.delete(o);
            if (set.size === 0) {
                this.#links.delete(id);
            }
        }
    }

    toString(): string {
        const data = Array
            .from(this.#links
                .values()
                .map(x => Array
                    .from(x)
                    .map(o => o?.toString() ?? 'unknown')
                    .join(', ')
                )
            )
            .map(x => `[ ${x} ]`)
            .join(', ');

        return `Entanglement(${data})`;
    }
}
