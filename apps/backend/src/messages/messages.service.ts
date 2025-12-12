import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMessageDto } from '@crm/types';
import { WhatsappService } from './whatsapp.service';

@Injectable()
export class MessagesService {
    constructor(
        private prisma: PrismaService,
        private whatsappService: WhatsappService
    ) { }

    async sendMessage(tenantId: string, userId: string, dto: CreateMessageDto) {
        // Check if contact exists and belongs to tenant
        const contact = await this.prisma.contact.findFirst({
            where: { id: dto.contactId, tenantId },
            select: { id: true, phone: true } // Need phone to send
        });

        if (!contact) {
            throw new NotFoundException('Contact not found');
        }

        // Send via WhatsApp API
        if (contact.phone) {
            await this.whatsappService.sendTextMessage(tenantId, contact.phone, dto.content);
        }

        // Create the message in DB
        return this.prisma.message.create({
            data: {
                content: dto.content,
                direction: 'OUTBOUND',
                status: 'SENT',
                channel: 'WHATSAPP',
                contactId: dto.contactId,
                userId: userId,
                tenantId: tenantId
            }
        });
    }

    async getConversations(tenantId: string) {
        // Get contacts with their most recent message
        // Prisma doesn't support complex distinct on relation simply, so we fetch contacts with messages
        const contacts = await this.prisma.contact.findMany({
            where: {
                tenantId,
                messages: { some: {} } // Only contacts with messages
            },
            include: {
                messages: {
                    orderBy: { createdAt: 'desc' },
                    take: 1
                }
            }
        });

        // Sort by most recent message
        return contacts.sort((a, b) => {
            const dateA = a.messages[0]?.createdAt.getTime() || 0;
            const dateB = b.messages[0]?.createdAt.getTime() || 0;
            return dateB - dateA;
        });
    }

    async getMessages(tenantId: string, contactId: string) {
        return this.prisma.message.findMany({
            where: {
                tenantId,
                contactId
            },
            orderBy: { createdAt: 'asc' },
            include: {
                user: {
                    select: { name: true }
                }
            }
        });
    }
}
