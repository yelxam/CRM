import { PrismaService } from '../prisma/prisma.service';
import { CreatePipelineDto, CreateDealDto, UpdateDealStatusDto } from '@crm/types';
export declare class KanbanService {
    private prisma;
    constructor(prisma: PrismaService);
    createPipeline(tenantId: string, dto: CreatePipelineDto): Promise<{
        stages: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            pipelineId: string;
        }[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
    }>;
    getPipelines(tenantId: string): Promise<({
        stages: ({
            deals: ({
                assignee: {
                    id: string;
                    email: string;
                    password: string;
                    name: string | null;
                    role: import(".prisma/client").$Enums.Role;
                    createdAt: Date;
                    updatedAt: Date;
                    tenantId: string | null;
                    teamId: string | null;
                } | null;
            } & {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                tenantId: string;
                title: string;
                value: import("@prisma/client/runtime/library").Decimal;
                priority: string;
                stageId: string;
                assignedTo: string | null;
            })[];
        } & {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            pipelineId: string;
        })[];
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
    })[]>;
    createDeal(tenantId: string, dto: CreateDealDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        title: string;
        value: import("@prisma/client/runtime/library").Decimal;
        priority: string;
        stageId: string;
        assignedTo: string | null;
    }>;
    updateDealStage(tenantId: string, dealId: string, dto: UpdateDealStatusDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        title: string;
        value: import("@prisma/client/runtime/library").Decimal;
        priority: string;
        stageId: string;
        assignedTo: string | null;
    }>;
}
