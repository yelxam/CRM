export declare class WhatsappService {
    private readonly logger;
    private connectionStatus;
    private qrCode;
    constructor();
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
