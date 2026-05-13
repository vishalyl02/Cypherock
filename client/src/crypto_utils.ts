import * as crypto from 'crypto';

export const CURVE_ORDER = BigInt(
    '0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141'
);

export class CryptoUtils {
    static generateRandomScalar(): Buffer {
        let buf: Buffer;
        do {
            buf = crypto.randomBytes(32);
        } while (BigInt('0x' + buf.toString('hex')) >= CURVE_ORDER);
        return buf;
    }

    static addMod(a: Buffer, b: Buffer): Buffer {
        const result = (this.toBig(a) + this.toBig(b)) % CURVE_ORDER;
        return this.toBuffer(result);
    }

    static mulMod(a: Buffer, b: Buffer): Buffer {
        const result = (this.toBig(a) * this.toBig(b)) % CURVE_ORDER;
        return this.toBuffer(result);
    }

    static subMod(a: Buffer, b: Buffer): Buffer {
        let result = (this.toBig(a) - this.toBig(b)) % CURVE_ORDER;
        if (result < 0n) result += CURVE_ORDER;
        return this.toBuffer(result);
    }

    static sha256(data: Buffer): Buffer {
        return crypto.createHash('sha256').update(data).digest();
    }

    static toBig(b: Buffer): bigint {
        return BigInt('0x' + b.toString('hex'));
    }

    static toBuffer(n: bigint): Buffer {
        return Buffer.from(n.toString(16).padStart(64, '0'), 'hex');
    }

    static toHex(b: Buffer): string {
        return b.toString('hex');
    }
}