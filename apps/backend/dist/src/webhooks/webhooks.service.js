"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var WebhooksService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhooksService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const workflows_service_1 = require("../workflows/workflows.service");
let WebhooksService = WebhooksService_1 = class WebhooksService {
    prisma;
    workflowsService;
    logger = new common_1.Logger(WebhooksService_1.name);
    constructor(prisma, workflowsService) {
        this.prisma = prisma;
        this.workflowsService = workflowsService;
    }
    async handleIncoming(id, payload) {
        this.logger.log(`Received webhook for ID: ${id}`, payload);
        const config = await this.prisma.webhookConfig.findFirst({
            where: { url: id }
        });
        if (!config) {
            this.logger.warn(`Webhook config not found for slug: ${id}`);
            return { success: false, message: 'Not found' };
        }
        const workflows = await this.prisma.workflow.findMany({
            where: {
                tenantId: config.tenantId,
                active: true
            }
        });
        for (const wf of workflows) {
            const nodes = wf.nodes;
            const hasWebhookTrigger = nodes.find(n => n.type === 'webhookStart');
            if (hasWebhookTrigger) {
                await this.workflowsService.execute(wf.id, payload);
            }
        }
        return { success: true, id };
    }
    async createConfig(tenantId, data) {
        return this.prisma.webhookConfig.create({
            data: {
                ...data,
                tenantId
            }
        });
    }
    async findAllConfigs(tenantId) {
        return this.prisma.webhookConfig.findMany({
            where: { tenantId }
        });
    }
    async deleteConfig(id) {
        return this.prisma.webhookConfig.delete({
            where: { id }
        });
    }
};
exports.WebhooksService = WebhooksService;
exports.WebhooksService = WebhooksService = WebhooksService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        workflows_service_1.WorkflowsService])
], WebhooksService);
//# sourceMappingURL=webhooks.service.js.map