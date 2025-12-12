import { Controller, Get, Post, Param } from '@nestjs/common';
import { WhatsappService } from './whatsapp.service';

@Controller('whatsapp')
export class WhatsappController {
    constructor(private readonly whatsappService: WhatsappService) { }

    @Post('connect/:tenantId')
    connect(@Param('tenantId') tenantId: string) {
        return this.whatsappService.connect(tenantId);
    }

    @Get('status/:tenantId')
    getStatus(@Param('tenantId') tenantId: string) {
        return this.whatsappService.getStatus(tenantId);
    }

    @Post('disconnect/:tenantId')
    disconnect(@Param('tenantId') tenantId: string) {
        return this.whatsappService.disconnect(tenantId);
    }
}
