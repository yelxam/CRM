import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class WorkflowsService {
    constructor(private readonly prisma: PrismaService) { }

    create(data: Prisma.WorkflowCreateInput) {
        return this.prisma.workflow.create({ data });
    }

    findAll() {
        return this.prisma.workflow.findMany();
    }

    findOne(id: string) {
        return this.prisma.workflow.findUnique({ where: { id } });
    }

    update(id: string, data: Prisma.WorkflowUpdateInput) {
        return this.prisma.workflow.update({
            where: { id },
            data,
        });
    }

    remove(id: string) {
        return this.prisma.workflow.delete({ where: { id } });
    }

    async execute(workflowId: string, input: any) {
        const workflow = await this.findOne(workflowId);
        if (!workflow || !workflow.active) return;

        const execution = await this.prisma.workflowExecution.create({
            data: {
                workflowId,
                status: 'PENDING',
                input,
                logs: []
            }
        });

        const nodes = workflow.nodes as any[];
        const edges = workflow.edges as any[];

        // Find start node (assuming type 'webhookStart' or just the one with no incoming edges or specific type)
        // For now, let's look for a node with type 'webhookTrigger' or similar, 
        // OR just start traversal if strict types aren't defined yet.
        // We'll trust the plan: sequential execution.

        try {
            await this.executeGraph(nodes, edges, execution.id, input);

            await this.prisma.workflowExecution.update({
                where: { id: execution.id },
                data: { status: 'COMPLETED', finishedAt: new Date() }
            });
        } catch (error) {
            await this.prisma.workflowExecution.update({
                where: { id: execution.id },
                data: { status: 'FAILED', finishedAt: new Date(), logs: [error.message] }
            });
        }
    }

    private async executeGraph(nodes: any[], edges: any[], executionId: string, input: any) {
        // Simple BFS/execution. 
        // This is a placeholder for the actual engine.
        // We need to identify the start node.
        const startNode = nodes.find(n => n.type === 'webhookStart' || n.type === 'start');

        if (!startNode) return;

        let currentNode = startNode;
        // Basic linear execution for prototype
        while (currentNode) {
            // "Execute" node
            // Save log

            // Find next node
            const edge = edges.find(e => e.source === currentNode.id);
            if (!edge) break;

            currentNode = nodes.find(n => n.id === edge.target);
        }
    }
}
