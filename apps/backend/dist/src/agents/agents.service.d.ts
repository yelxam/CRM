import { MessagesService } from '../messages/messages.service';
import { AiService } from '../ai/ai.service';
export declare class AgentsService {
    private messagesService;
    private aiService;
    constructor(messagesService: MessagesService, aiService: AiService);
    processMessage(tenantId: string, contactId: string, content: string): Promise<void>;
}
