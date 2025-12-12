
import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { WorkflowsService } from '../workflows/workflows.service';

@Injectable()
export class WebhooksService {
    private readonly logger = new Logger(WebhooksService.name);

    constructor(
        private prisma: PrismaService,
        private workflowsService: WorkflowsService
    ) { }

    async handleIncoming(id: string, payload: any) {
        this.logger.log(`Received webhook for ID: ${id}`, payload);

        // 1. Find the WebhookConfig
        // In a real scenario, 'id' might be the 'url' slug or the UUID.
        // Let's assume 'id' passed here is the unique part of the URL.
        const config = await this.prisma.webhookConfig.findFirst({
            where: { url: id }
        });

        if (!config) {
            this.logger.warn(`Webhook config not found for slug: ${id}`);
            return { success: false, message: 'Not found' };
        }

        // 2. Find active workflows for this tenant that start with a webhook trigger
        // For simplicity, we trigger specific workflows or ALL workflows for the tenant that have a WebhookTrigger.
        // Ideally, we'd link WebhookConfig to Workflow.
        // Let's search for workflows where nodes JSON contains the webhook config ID or generic trigger.
        // For MVP, we will fetch all active workflows for the tenant.

        const workflows = await this.prisma.workflow.findMany({
            where: {
                tenantId: config.tenantId,
                active: true
            }
        });

        // This is inefficient but functional for MVP: Check if workflow has a Webhook Start node
        // In production, we'd use a better query or relationship.
        for (const wf of workflows) {
            const nodes = wf.nodes as any[];
            const hasWebhookTrigger = nodes.find(n => n.type === 'webhookStart');

            if (hasWebhookTrigger) {
                // In a real engine we'd check if this specific webhook config is mapped to this start node.
                // For now, trigger all.
                await this.workflowsService.execute(wf.id, payload);
            }
        }

        return { success: true, id };
    }

    async createConfig(tenantId: string, data: { name: string, url: string, events: string[] }) {
        return this.prisma.webhookConfig.create({
            data: {
                ...data,
                tenantId
            }
        });
    }

    async findAllConfigs(tenantId: string) {
        return this.prisma.webhookConfig.findMany({
            where: { tenantId }
        });
    }

    async deleteConfig(id: string) {
        return this.prisma.webhookConfig.delete({
            where: { id }
        });
    }
}
