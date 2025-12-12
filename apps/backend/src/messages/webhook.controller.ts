import { Controller, Post, Body, Headers, BadRequestException } from '@nestjs/common';
import { MessagesService } from '../messages/messages.service';
import { AgentsService } from '../agents/agents.service';
import { PrismaService } from '../prisma/prisma.service';

@Controller('webhook')
export class WebhookController {
    constructor(
        private messagesService: MessagesService,
        private agentsService: AgentsService,
        private prisma: PrismaService
    ) { }

    @Post('whatsapp')
    async receiveWhatsApp(@Body() body: { from: string, content: string, tenantId: string }) {
        // Simulation Endpoint
        // In real world, we'd lookup Contact by 'from' (phone number)
        // For MVP, we presume we get the contact ID or we assume 'from' matches a phone number in DB.

        // Let's try to find contact by phone, or create if not exists
        if (!body.tenantId) throw new BadRequestException('tenantId required for simulation');

        let contact = await this.prisma.contact.findFirst({
            where: { phone: body.from, tenantId: body.tenantId }
        });

        if (!contact) {
            contact = await this.prisma.contact.create({
                data: {
                    name: `Guest ${body.from}`,
                    phone: body.from,
                    tenantId: body.tenantId,
                    tags: ['inbound-lead']
                }
            });
        }

        // Save Inbound Message
        await this.prisma.message.create({
            data: {
                content: body.content,
                direction: 'INBOUND',
                status: 'DELIVERED',
                channel: 'WHATSAPP',
                contactId: contact.id,
                tenantId: body.tenantId
            }
        });

        // Trigger AI Agent
        this.agentsService.processMessage(body.tenantId, contact.id, body.content);

        return { status: 'received' };
    }
}
