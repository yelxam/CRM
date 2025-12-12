import { PrismaService } from '../prisma/prisma.service';
export declare class WhatsappService {
    private prisma;
    private readonly logger;
    private readonly baseUrl;
    constructor(prisma: PrismaService);
    sendTextMessage(tenantId: string, to: string, text: string): Promise<boolean>;
}
