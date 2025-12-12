import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
// import makeWASocket...
// import { Boom }...
import { PrismaService } from '../prisma/prisma.service';
import { MessagesService } from './messages.service';

@Injectable()
export class BaileysService implements OnModuleInit {
    private readonly logger = new Logger(BaileysService.name);
    // In-memory map of sessions (simulated or real)
    private sessions: Map<string, any> = new Map();

    constructor(
        private prisma: PrismaService,
        private messagesService: MessagesService
    ) { }

    async onModuleInit() {
        this.logger.warn('Baileys/Unofficial WhatsApp is in MOCK mode (Dependencies missing). Handling multi-session simulation.');
        const instances = await this.prisma.whatsAppInstance.findMany();
        for (const instance of instances) {
            this.simulateSession(instance.id);
        }
    }

    async createInstance(tenantId: string, name: string) {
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

    async deleteInstance(id: string) {
        await this.prisma.whatsAppInstance.delete({ where: { id } });
        this.sessions.delete(id);
        return { success: true };
    }

    async getInstances(tenantId: string) {
        return this.prisma.whatsAppInstance.findMany({
            where: { tenantId }
        });
    }

    async getQrCode(instanceId: string) {
        const session = this.sessions.get(instanceId);
        if (!session) return { qr: null, status: 'DISCONNECTED' };
        return { qr: session.qr, status: session.status };
    }

    private simulateSession(instanceId: string) {
        let state = { status: 'connecting', qr: null as string | null };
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

    private async updateInstanceStatus(id: string, status: string) {
        try {
            await this.prisma.whatsAppInstance.update({
                where: { id },
                data: { status }
            });
        } catch (e) {
            this.logger.error(`Failed to update instance ${id} status: ${e}`);
        }
    }
}
