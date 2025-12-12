import { Controller, Get, Post, Body, Param, UseGuards, Request, Delete } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateMessageDto } from '@crm/types';
import { BaileysService } from './baileys.service';

@Controller('messages')
@UseGuards(AuthGuard('jwt'))
export class MessagesController {
    constructor(
        private readonly messagesService: MessagesService,
        private readonly baileysService: BaileysService
    ) { }

    @Post()
    sendMessage(@Request() req: any, @Body() dto: CreateMessageDto) {
        return this.messagesService.sendMessage(req.user.tenantId, req.user.id, dto);
    }

    @Get('conversations')
    async getConversations(@Request() req: any) {
        return this.messagesService.getConversations(req.user.tenantId);
    }

    @Post('unofficial/instances')
    createInstance(@Request() req: any, @Body() body: { name: string }) {
        return this.baileysService.createInstance(req.user.tenantId, body.name);
    }

    @Get('unofficial/instances')
    getInstances(@Request() req: any) {
        return this.baileysService.getInstances(req.user.tenantId);
    }

    @Delete('unofficial/instances/:id')
    deleteInstance(@Param('id') id: string) {
        return this.baileysService.deleteInstance(id);
    }

    @Get('unofficial/instances/:id/qr')
    getQrCode(@Param('id') id: string) {
        return this.baileysService.getQrCode(id);
    }

    @Get(':contactId')
    getMessages(@Request() req: any, @Param('contactId') contactId: string) {
        return this.messagesService.getMessages(req.user.tenantId, contactId);
    }
}
