import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './prisma/prisma.module';
import { ContactsModule } from './contacts/contacts.module';
import { KanbanModule } from './kanban/kanban.module';
import { TenantsModule } from './tenants/tenants.module';

import { MessagesModule } from './messages/messages.module';
import { AgentsModule } from './agents/agents.module';
import { TeamsModule } from './teams/teams.module';
import { WorkflowsModule } from './workflows/workflows.module';
import { AiModule } from './ai/ai.module';
import { WebhooksModule } from './webhooks/webhooks.module';
import { WhatsappModule } from './whatsapp/whatsapp.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    UsersModule,
    PrismaModule,
    ContactsModule,
    KanbanModule,
    TenantsModule,
    MessagesModule,
    AgentsModule,
    TeamsModule,
    WorkflowsModule,
    AiModule,
    WebhooksModule,
    WhatsappModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
