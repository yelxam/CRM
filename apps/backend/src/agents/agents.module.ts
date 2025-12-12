import { Module, forwardRef } from '@nestjs/common';
import { AgentsService } from './agents.service';
import { MessagesModule } from '../messages/messages.module';
import { AiModule } from '../ai/ai.module';

@Module({
    imports: [forwardRef(() => MessagesModule), AiModule],
    providers: [AgentsService],
    exports: [AgentsService],
})
export class AgentsModule { }
