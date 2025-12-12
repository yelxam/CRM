import { WhatsappService } from './whatsapp.service';
export declare class WhatsappController {
    private readonly whatsappService;
    constructor(whatsappService: WhatsappService);
    connect(tenantId: string): Promise<{
        status: string;
        message: string;
    }>;
    getStatus(tenantId: string): {
        status: string;
        qrCode: string | null;
    };
    disconnect(tenantId: string): Promise<{
        status: string;
    }>;
}
