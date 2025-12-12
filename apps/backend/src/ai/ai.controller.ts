
import { Body, Controller, Post, UseGuards, Request } from '@nestjs/common';
import { AiService } from './ai.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('ai')
@UseGuards(AuthGuard('jwt'))
export class AiController {
    constructor(private readonly aiService: AiService) { }

    @Post('generate')
    async generate(@Body() body: { prompt: string }, @Request() req: any) {
        return { text: await this.aiService.generateText(req.user.tenantId, body.prompt) };
    }
}
