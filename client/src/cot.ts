import * as crypto from 'crypto';
import { CryptoUtils, CURVE_ORDER } from './crypto_utils';


const P_FIELD = BigInt('0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F');

export class CoTProtocol {
    private y: Buffer = Buffer.alloc(32);
    private alpha: Buffer = Buffer.alloc(32);

    private b_scalars: Buffer[] = [];
    private A_points: Buffer[] = [];
    private bits: number[] = [];

    init(): void {
        this.y = CryptoUtils.generateRandomScalar();
        console.log('Client multiplicative share y:', CryptoUtils.toHex(this.y));


        this.bits = [];
        for (let i = 0; i < 256; i++) {
            const byteIdx = 31 - Math.floor(i / 8);
            const bitIdx  = i % 8;
            this.bits.push((this.y[byteIdx] >> bitIdx) & 1);
        }
    }

    getMultShareHex(): string {
        return CryptoUtils.toHex(this.y);
    }

    getAdditiveShareHex(): string {
        return CryptoUtils.toHex(this.alpha);
    }

   
    processSetupMessage(data: Buffer): Buffer {
        if (data.length !== 256 * 33)
            throw new Error(`Bad setup size: ${data.length}`);

        this.A_points = [];
        this.b_scalars = [];
        const response = Buffer.alloc(256 * 33);

        for (let i = 0; i < 256; i++) {
            const A = Buffer.from(data.slice(i * 33, i * 33 + 33));
            this.A_points.push(A);


            const b = CryptoUtils.generateRandomScalar();
            this.b_scalars.push(b);

     
            const bG = this.scalarMulG(b);

            let B: Buffer;
            if (this.bits[i] === 0) {
     
                B = bG;
            } else {
            
                B = this.pointAdd(bG, A);
            }

            B.copy(response, i * 33);
        }

        return response;
    }

    processServerResult(data: Buffer): void {
        if (data.length !== 256 * 64)
            throw new Error(`Bad result size: ${data.length}`);

        let V = 0n;

        for (let i = 0; i < 256; i++) {
            const e0 = data.slice(i * 64,      i * 64 + 32);
            const e1 = data.slice(i * 64 + 32, i * 64 + 64);

  
            const bA_point = this.scalarMulPoint(this.b_scalars[i], this.A_points[i]);
            const kc = Buffer.from(bA_point.slice(1, 33)); 

            
            const hkc = CryptoUtils.sha256(kc);
            const ec  = this.bits[i] === 0 ? e0 : e1;
            const mc  = Buffer.alloc(32);
            for (let j = 0; j < 32; j++) {
                mc[j] = hkc[j] ^ ec[j];
            }


            const pow2i  = 1n << BigInt(i);
            const mcBig  = CryptoUtils.toBig(mc);
            V = (V + pow2i * mcBig % CURVE_ORDER) % CURVE_ORDER;
        }

        this.alpha = CryptoUtils.toBuffer(V);
    }


    verify(): void {
        console.log('Client additive share alpha (V):', CryptoUtils.toHex(this.alpha));
        console.log('Note: Full verification (alpha + beta = x*y mod n) printed by server');
    }

    private scalarMulG(scalar: Buffer): Buffer {
        const ecdh = crypto.createECDH('secp256k1');
        ecdh.setPrivateKey(scalar);
        return ecdh.getPublicKey(null, 'compressed') as Buffer;
    }

 
    private scalarMulPoint(scalar: Buffer, point: Buffer): Buffer {
        const k = CryptoUtils.toBig(scalar);
        const P = this.decompress(point);
        const R = this.scalarMulAffine(k, P);
        return this.compress(R);
    }


    private pointAdd(P: Buffer, Q: Buffer): Buffer {
        const Pxy = this.decompress(P);
        const Qxy = this.decompress(Q);
        const R   = this.affineAdd(Pxy, Qxy);
        return this.compress(R);
    }

   
    private decompress(point: Buffer): { x: bigint; y: bigint } {
        const x = BigInt('0x' + point.slice(1).toString('hex'));
        const p = P_FIELD;
        const ySquared = (x ** 3n + 7n) % p;
        let y = this.modPow(ySquared, (p + 1n) / 4n, p);
        const yIsOdd    = (y & 1n) === 1n;
        const wantOdd   = (point[0] & 1) === 1;
        if (yIsOdd !== wantOdd) y = p - y;
        return { x, y };
    }

   
    private compress(pt: { x: bigint; y: bigint }): Buffer {
        const buf = Buffer.alloc(33);
        buf[0] = (pt.y & 1n) ? 0x03 : 0x02;
        Buffer.from(pt.x.toString(16).padStart(64, '0'), 'hex').copy(buf, 1);
        return buf;
    }

    
    private affineAdd(
        P: { x: bigint; y: bigint },
        Q: { x: bigint; y: bigint }
    ): { x: bigint; y: bigint } {
        const p = P_FIELD;

       
        if (P.x === Q.x && P.y === Q.y) {
            const lam = 3n * P.x * P.x % p * this.modInv(2n * P.y % p, p) % p;
            const rx  = (lam * lam % p - 2n * P.x % p + 2n * p) % p;
            const ry  = (lam * ((P.x - rx + p) % p) % p - P.y + p) % p;
            return { x: rx, y: ry };
        }

      
        const dx  = (Q.x - P.x + p) % p;
        const dy  = (Q.y - P.y + p) % p;
        const lam = dy * this.modInv(dx, p) % p;
        const rx  = (lam * lam % p - P.x - Q.x + 2n * p) % p;
        const ry  = (lam * ((P.x - rx + p) % p) % p - P.y + p) % p;
        return { x: rx, y: ry };
    }

    
    private scalarMulAffine(
        k: bigint,
        P: { x: bigint; y: bigint }
    ): { x: bigint; y: bigint } {
        let R: { x: bigint; y: bigint } | null = null;
        let Q = { ...P };
        let n = k;

        while (n > 0n) {
            if (n & 1n) {
                R = R === null ? { ...Q } : this.affineAdd(R, Q);
            }
            Q = this.affineAdd(Q, Q);
            n >>= 1n;
        }

        if (R === null) throw new Error('Scalar multiplication by zero');
        return R;
    }

  
    private modPow(base: bigint, exp: bigint, mod: bigint): bigint {
        let result = 1n;
        base = base % mod;
        while (exp > 0n) {
            if (exp & 1n) result = result * base % mod;
            exp >>= 1n;
            base = base * base % mod;
        }
        return result;
    }

    
    private modInv(a: bigint, m: bigint): bigint {
        return this.modPow(a, m - 2n, m);
    }
}