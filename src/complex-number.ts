import { Decimal } from 'decimal.js';

export class ComplexNumber {
    static fromPolar(r: Decimal.Value, angleRad: Decimal.Value): ComplexNumber {
        const rD = new Decimal(r);
        const c = new Decimal(Math.cos(new Decimal(angleRad).toNumber()));
        const s = new Decimal(Math.sin(new Decimal(angleRad).toNumber()));
        return new ComplexNumber(rD.mul(c), rD.mul(s));
    }

    real: Decimal;
    complex: Decimal;

    constructor(real: Decimal.Value, complex: Decimal.Value) {
        this.real = new Decimal(real);
        this.complex = new Decimal(complex);
    }

    add(other: ComplexNumber): ComplexNumber {
        return new ComplexNumber(
            this.real.add(other.real),
            this.complex.add(other.complex),
        );
    }

    sub(other: ComplexNumber): ComplexNumber {
        return new ComplexNumber(
            this.real.sub(other.real),
            this.complex.sub(other.complex),
        );
    }
}