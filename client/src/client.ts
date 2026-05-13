import * as net from 'net';
import { CoTProtocol } from './cot';

export class Client {
    private socket: net.Socket;
    private cot: CoTProtocol;
    private step: number = 0;
    private buffer: Buffer = Buffer.alloc(0);

    constructor(host: string, port: number) {
        this.socket = new net.Socket();
        this.cot = new CoTProtocol();
        this.cot.init();

        console.log('Client multiplicative share a:', this.cot.getMultShareHex());

        this.socket.connect(port, host, () => {
            console.log('Connected to server');
        });

        this.socket.on('data', (data: Buffer) => {
            this.buffer = Buffer.concat([this.buffer, data]);
            this.tryProcessMessage();
        });

        this.socket.on('error', (err) => console.error('Socket error:', err));
    }

    private tryProcessMessage(): void {
        while (this.buffer.length >= 4) {
            const len = this.buffer.readUInt32BE(0);
            if (this.buffer.length < 4 + len) break;
            const msg = this.buffer.slice(4, 4 + len);
            this.buffer = this.buffer.slice(4 + len);
            this.handleMessage(msg);
        }
    }

    private handleMessage(data: Buffer): void {
        if (this.step === 0) {
            const response = this.cot.processSetupMessage(data);
            this.sendMessage(response);
        } else if (this.step === 1) {
    
            this.cot.processServerResult(data);
            console.log('Client additive share alpha:', this.cot.getAdditiveShareHex());
            this.cot.verify();
        }
        this.step++;
    }

    private sendMessage(data: Buffer): void {
        const len = Buffer.allocUnsafe(4);
        len.writeUInt32BE(data.length, 0);
        this.socket.write(Buffer.concat([len, data]));
    }
}