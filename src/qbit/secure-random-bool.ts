export function secureRandomBool(bias: number): boolean {
    if (isNaN(bias) || bias < 0 || bias > 1) {
        throw new Error(`The bias must be between 0 and 1`);
    }

    const array = new Uint32Array(1);
    crypto.getRandomValues(array);

    const random = array[0] / (0xFFFFFFFF + 1);
    return random < bias;
}