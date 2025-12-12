
import { Body, Controller, Param, Post, Get, Delete, UseGuards, Request } from '@nestjs/common';
import { WebhooksService } from './webhooks.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('webhooks')
export class WebhooksController {
    constructor(private readonly webhooksService: WebhooksService) { }

    @Post(':id/incoming')
    async receive(@Param('id') id: string, @Body() body: any) {
        return this.webhooksService.handleIncoming(id, body);
    }

    @UseGuards(AuthGuard('jwt'))
    @Post('config')
    createConfig(@Request() req: any, @Body() body: { name: string, url: string, events: string[] }) {
        return this.webhooksService.createConfig(req.user.tenantId, body);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get('config')
    findAllConfigs(@Request() req: any) {
        return this.webhooksService.findAllConfigs(req.user.tenantId);
    }

    @UseGuards(AuthGuard('jwt'))
    @Delete('config/:id')
    deleteConfig(@Param('id') id: string) {
        return this.webhooksService.deleteConfig(id);
    }
}
