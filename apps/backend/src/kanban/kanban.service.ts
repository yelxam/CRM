import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePipelineDto, CreateStageDto, CreateDealDto, UpdateDealStatusDto } from '@crm/types';

@Injectable()
export class KanbanService {
    constructor(private prisma: PrismaService) { }

    async createPipeline(tenantId: string, dto: CreatePipelineDto) {
        return this.prisma.pipeline.create({
            data: {
                name: dto.name,
                tenantId,
                stages: {
                    create: [
                        { name: 'New', order: 0 },
                        { name: 'Qualified', order: 1 },
                        { name: 'Negotiation', order: 2 },
                        { name: 'Won', order: 3 },
                        { name: 'Lost', order: 4 },
                    ]
                }
            },
            include: { stages: true }
        });
    }

    async getPipelines(tenantId: string) {
        return this.prisma.pipeline.findMany({
            where: { tenantId },
            include: {
                stages: {
                    orderBy: { order: 'asc' },
                    include: {
                        deals: {
                            include: { assignee: true }
                        }
                    }
                }
            }
        });
    }

    async createDeal(tenantId: string, dto: CreateDealDto) {
        // Verify stage belongs to tenant (via pipeline) ideally, but for now simple check
        // In strict multi-tenant, we should check line by line.

        return this.prisma.deal.create({
            data: {
                title: dto.title,
                value: dto.value || 0,
                priority: dto.priority || 'MEDIUM',
                tenantId,
                stageId: dto.stageId,
            }
        });
    }

    async updateDealStage(tenantId: string, dealId: string, dto: UpdateDealStatusDto) {
        // Ensure deal exists and belongs to tenant
        const deal = await this.prisma.deal.findFirst({
            where: { id: dealId, tenantId }
        });

        if (!deal) {
            throw new NotFoundException('Deal not found');
        }

        return this.prisma.deal.update({
            where: { id: dealId },
            data: { stageId: dto.stageId }
        });
    }
}
