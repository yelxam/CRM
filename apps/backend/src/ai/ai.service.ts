
import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import OpenAI from 'openai';

@Injectable()
export class AiService {
    private readonly logger = new Logger(AiService.name);

    constructor(private prisma: PrismaService) { }

    async generateText(tenantId: string, prompt: string): Promise<string> {
        const tenant = await this.prisma.tenant.findUnique({
            where: { id: tenantId }
        });

        if (!tenant || !tenant.openAiApiKey) {
            this.logger.warn(`Tenant ${tenantId} missing OpenAI Key`);
            return `[AI Mock] Please configure your OpenAI API Key in Settings > Agents to receive real responses. (Prompt: ${prompt})`;
        }

        try {
            const openai = new OpenAI({
                apiKey: tenant.openAiApiKey,
            });

            const completion = await openai.chat.completions.create({
                messages: [{ role: "user", content: prompt }],
                model: "gpt-3.5-turbo",
            });

            return completion.choices[0].message.content || "";
        } catch (error) {
            this.logger.error(`OpenAI Error: ${error.message}`, error.stack);
            return `[AI Error] Failed to generate response: ${error.message}`;
        }
    }
}
