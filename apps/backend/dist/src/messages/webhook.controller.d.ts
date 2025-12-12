import { MessagesService } from '../messages/messages.service';
import { AgentsService } from '../agents/agents.service';
import { PrismaService } from '../prisma/prisma.service';
export declare class WebhookController {
    private messagesService;
    private agentsService;
    private prisma;
    constructor(messagesService: MessagesService, agentsService: AgentsService, prisma: PrismaService);
    receiveWhatsApp(body: {
        from: string;
        content: string;
        tenantId: string;
    }): Promise<{
        status: string;
    }>;
}
