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
var BaileysService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaileysService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const messages_service_1 = require("./messages.service");
let BaileysService = BaileysService_1 = class BaileysService {
    prisma;
    messagesService;
    logger = new common_1.Logger(BaileysService_1.name);
    sessions = new Map();
    constructor(prisma, messagesService) {
        this.prisma = prisma;
        this.messagesService = messagesService;
    }
    async onModuleInit() {
        this.logger.warn('Baileys/Unofficial WhatsApp is in MOCK mode (Dependencies missing). Handling multi-session simulation.');
        const instances = await this.prisma.whatsAppInstance.findMany();
        for (const instance of instances) {
            this.simulateSession(instance.id);
        }
    }
    async createInstance(tenantId, name) {
        const instance = await this.prisma.whatsAppInstance.create({
            data: {
                tenantId,
                name,
                status: 'DISCONNECTED'
            }
        });
        this.simulateSession(instance.id);
        return instance;
    }
    async deleteInstance(id) {
        await this.prisma.whatsAppInstance.delete({ where: { id } });
        this.sessions.delete(id);
        return { success: true };
    }
    async getInstances(tenantId) {
        return this.prisma.whatsAppInstance.findMany({
            where: { tenantId }
        });
    }
    async getQrCode(instanceId) {
        const session = this.sessions.get(instanceId);
        if (!session)
            return { qr: null, status: 'DISCONNECTED' };
        return { qr: session.qr, status: session.status };
    }
    simulateSession(instanceId) {
        let state = { status: 'connecting', qr: null };
        this.sessions.set(instanceId, state);
        setTimeout(async () => {
            state.status = 'QR_READY';
            state.qr = `mock-qr-${instanceId}-${Date.now()}`;
            await this.updateInstanceStatus(instanceId, 'QR_READY');
            setTimeout(async () => {
                state.status = 'CONNECTED';
                state.qr = null;
                await this.updateInstanceStatus(instanceId, 'CONNECTED');
            }, 10000);
        }, 2000);
    }
    async updateInstanceStatus(id, status) {
        try {
            await this.prisma.whatsAppInstance.update({
                where: { id },
                data: { status }
            });
        }
        catch (e) {
            this.logger.error(`Failed to update instance ${id} status: ${e}`);
        }
    }
};
exports.BaileysService = BaileysService;
exports.BaileysService = BaileysService = BaileysService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        messages_service_1.MessagesService])
], BaileysService);
//# sourceMappingURL=baileys.service.js.map