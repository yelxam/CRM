import { Module, forwardRef } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { MessagesController } from './messages.controller';
import { WebhookController } from './webhook.controller';
import { WhatsappService } from './whatsapp.service';
import { BaileysService } from './baileys.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AgentsModule } from '../agents/agents.module';

@Module({
    imports: [PrismaModule, forwardRef(() => AgentsModule)],
    controllers: [MessagesController, WebhookController],
    providers: [MessagesService, WhatsappService, BaileysService],
    exports: [MessagesService, WhatsappService, BaileysService],
})
export class MessagesModule { }
