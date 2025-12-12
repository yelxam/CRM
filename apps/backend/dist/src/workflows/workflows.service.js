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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkflowsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let WorkflowsService = class WorkflowsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(data) {
        return this.prisma.workflow.create({ data });
    }
    findAll() {
        return this.prisma.workflow.findMany();
    }
    findOne(id) {
        return this.prisma.workflow.findUnique({ where: { id } });
    }
    update(id, data) {
        return this.prisma.workflow.update({
            where: { id },
            data,
        });
    }
    remove(id) {
        return this.prisma.workflow.delete({ where: { id } });
    }
    async execute(workflowId, input) {
        const workflow = await this.findOne(workflowId);
        if (!workflow || !workflow.active)
            return;
        const execution = await this.prisma.workflowExecution.create({
            data: {
                workflowId,
                status: 'PENDING',
                input,
                logs: []
            }
        });
        const nodes = workflow.nodes;
        const edges = workflow.edges;
        try {
            await this.executeGraph(nodes, edges, execution.id, input);
            await this.prisma.workflowExecution.update({
                where: { id: execution.id },
                data: { status: 'COMPLETED', finishedAt: new Date() }
            });
        }
        catch (error) {
            await this.prisma.workflowExecution.update({
                where: { id: execution.id },
                data: { status: 'FAILED', finishedAt: new Date(), logs: [error.message] }
            });
        }
    }
    async executeGraph(nodes, edges, executionId, input) {
        const startNode = nodes.find(n => n.type === 'webhookStart' || n.type === 'start');
        if (!startNode)
            return;
        let currentNode = startNode;
        while (currentNode) {
            const edge = edges.find(e => e.source === currentNode.id);
            if (!edge)
                break;
            currentNode = nodes.find(n => n.id === edge.target);
        }
    }
};
exports.WorkflowsService = WorkflowsService;
exports.WorkflowsService = WorkflowsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], WorkflowsService);
//# sourceMappingURL=workflows.service.js.map