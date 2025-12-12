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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhookController = void 0;
const common_1 = require("@nestjs/common");
const messages_service_1 = require("../messages/messages.service");
const agents_service_1 = require("../agents/agents.service");
const prisma_service_1 = require("../prisma/prisma.service");
let WebhookController = class WebhookController {
    messagesService;
    agentsService;
    prisma;
    constructor(messagesService, agentsService, prisma) {
        this.messagesService = messagesService;
        this.agentsService = agentsService;
        this.prisma = prisma;
    }
    async receiveWhatsApp(body) {
        if (!body.tenantId)
            throw new common_1.BadRequestException('tenantId required for simulation');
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
        this.agentsService.processMessage(body.tenantId, contact.id, body.content);
        return { status: 'received' };
    }
};
exports.WebhookController = WebhookController;
__decorate([
    (0, common_1.Post)('whatsapp'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WebhookController.prototype, "receiveWhatsApp", null);
exports.WebhookController = WebhookController = __decorate([
    (0, common_1.Controller)('webhook'),
    __metadata("design:paramtypes", [messages_service_1.MessagesService,
        agents_service_1.AgentsService,
        prisma_service_1.PrismaService])
], WebhookController);
//# sourceMappingURL=webhook.controller.js.map