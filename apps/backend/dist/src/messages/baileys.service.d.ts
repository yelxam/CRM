import { OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MessagesService } from './messages.service';
export declare class BaileysService implements OnModuleInit {
    private prisma;
    private messagesService;
    private readonly logger;
    private sessions;
    constructor(prisma: PrismaService, messagesService: MessagesService);
    onModuleInit(): Promise<void>;
    createInstance(tenantId: string, name: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        status: string;
        qr: string | null;
    }>;
    deleteInstance(id: string): Promise<{
        success: boolean;
    }>;
    getInstances(tenantId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        status: string;
        qr: string | null;
    }[]>;
    getQrCode(instanceId: string): Promise<{
        qr: any;
        status: any;
    }>;
    private simulateSession;
    private updateInstanceStatus;
}
