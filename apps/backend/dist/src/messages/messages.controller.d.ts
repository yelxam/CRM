import { MessagesService } from './messages.service';
import { CreateMessageDto } from '@crm/types';
import { BaileysService } from './baileys.service';
export declare class MessagesController {
    private readonly messagesService;
    private readonly baileysService;
    constructor(messagesService: MessagesService, baileysService: BaileysService);
    sendMessage(req: any, dto: CreateMessageDto): Promise<{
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
    getConversations(req: any): Promise<({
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
    createInstance(req: any, body: {
        name: string;
    }): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        status: string;
        qr: string | null;
    }>;
    getInstances(req: any): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        status: string;
        qr: string | null;
    }[]>;
    deleteInstance(id: string): Promise<{
        success: boolean;
    }>;
    getQrCode(id: string): Promise<{
        qr: any;
        status: any;
    }>;
    getMessages(req: any, contactId: string): Promise<({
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
