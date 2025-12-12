"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessagesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const whatsapp_service_1 = require("./whatsapp.service");
let MessagesService = class MessagesService {
    prisma;
    whatsappService;
    constructor(prisma, whatsappService) {
        this.prisma = prisma;
        this.whatsappService = whatsappService;
    }
    async sendMessage(tenantId, userId, dto) {
        const contact = await this.prisma.contact.findFirst({
            where: { id: dto.contactId, tenantId },
            select: { id: true, phone: true }
        });
        if (!contact) {
            throw new common_1.NotFoundException('Contact not found');
        }
        if (contact.phone) {
            await this.whatsappService.sendTextMessage(tenantId, contact.phone, dto.content);
        }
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
    async getConversations(tenantId) {
        const contacts = await this.prisma.contact.findMany({
            where: {
                tenantId,
                messages: { some: {} }
            },
            include: {
                messages: {
                    orderBy: { createdAt: 'desc' },
                    take: 1
                }
            }
        });
        return contacts.sort((a, b) => {
            const dateA = a.messages[0]?.createdAt.getTime() || 0;
            const dateB = b.messages[0]?.createdAt.getTime() || 0;
            return dateB - dateA;
        });
    }
    async getMessages(tenantId, contactId) {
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
};
exports.MessagesService = MessagesService;
exports.MessagesService = MessagesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        whatsapp_service_1.WhatsappService])
], MessagesService);
//# sourceMappingURL=messages.service.js.map