import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class WhatsappService {
    private readonly logger = new Logger(WhatsappService.name);
    private connectionStatus = 'DISCONNECTED'; // DISCONNECTED, CONNECTING, CONNECTED
    private qrCode: string | null = null;

    constructor() {
        this.logger.log('WhatsappService initialized (Mocked Mode)');
    }

    async connect(tenantId: string) {
        this.logger.log(`Connecting WhatsApp for tenant ${tenantId}...`);
        this.connectionStatus = 'CONNECTING';

        // Simulate QR Generation delay
        setTimeout(() => {
            this.qrCode = 'mock-qr-code-data-' + Date.now();
            this.logger.log('QR Code generated (Mock)');
        }, 1000);

        // Simulate Connection Success after 15s
        setTimeout(() => {
            this.connectionStatus = 'CONNECTED';
            this.qrCode = null;
            this.logger.log('WhatsApp Connected (Mock)');
        }, 15000);

        return { status: 'initiating', message: 'Connection process started. Poll for status.' };
    }

    getStatus(tenantId: string) {
        // In a real app, we would map tenantId to a specific session
        return {
            status: this.connectionStatus,
            qrCode: this.qrCode
        };
    }

    async disconnect(tenantId: string) {
        this.connectionStatus = 'DISCONNECTED';
        this.qrCode = null;
        return { status: 'disconnected' };
    }
}
