import { Injectable } from '@nestjs/common';
import { MessagesService } from '../messages/messages.service';
import { AiService } from '../ai/ai.service';

@Injectable()
export class AgentsService {
    constructor(
        private messagesService: MessagesService,
        private aiService: AiService
    ) { }

    async processMessage(tenantId: string, contactId: string, content: string) {
        // Use AI Service which handles API Key check internally
        const reply = await this.aiService.generateText(tenantId, content);

        if (reply) {
            await this.messagesService.sendMessage(tenantId, 'AI_BOT_ID', {
                contactId,
                content: reply,
                channel: 'WHATSAPP'
            });
        }
    }
}
