import { PrismaService } from '../prisma/prisma.service';
import { CreateMessageDto } from '@crm/types';
import { WhatsappService } from './whatsapp.service';
export declare class MessagesService {
    private prisma;
    private whatsappService;
    constructor(prisma: PrismaService, whatsappService: WhatsappService);
    sendMessage(tenantId: string, userId: string, dto: CreateMessageDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        content: string;
        direction: string;
        status: string;
        channel: string;
        contactId: string;
        userId: string | null;
    }>;
    getConversations(tenantId: string): Promise<({
        messages: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            tenantId: string;
            content: string;
            direction: string;
            status: string;
            channel: string;
            contactId: string;
            userId: string | null;
        }[];
    } & {
        id: string;
        email: string | null;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        phone: string | null;
        tags: string[];
    })[]>;
    getMessages(tenantId: string, contactId: string): Promise<({
        user: {
            name: string | null;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        content: string;
        direction: string;
        status: string;
        channel: string;
        contactId: string;
        userId: string | null;
    })[]>;
}
