import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WhatsappService {
    private readonly logger = new Logger(WhatsappService.name);
    private readonly baseUrl = 'https://graph.facebook.com/v17.0';

    constructor(private prisma: PrismaService) { }

    async sendTextMessage(tenantId: string, to: string, text: string) {
        const tenant = await this.prisma.tenant.findUnique({ where: { id: tenantId } });
        if (!tenant || !tenant.metaAccessToken || !tenant.metaPhoneNumberId) {
            this.logger.error('Missing Meta credentials for tenant ' + tenantId);
            return false;
        }

        try {
            await axios.post(
                `${this.baseUrl}/${tenant.metaPhoneNumberId}/messages`,
                {
                    messaging_product: 'whatsapp',
                    to: to,
                    text: { body: text },
                },
                {
                    headers: {
                        Authorization: `Bearer ${tenant.metaAccessToken}`,
                        'Content-Type': 'application/json',
                    },
                },
            );
            return true;
        } catch (error) {
            this.logger.error('Failed to send WhatsApp message', error.response?.data || error.message);
            return false;
        }
    }
}
