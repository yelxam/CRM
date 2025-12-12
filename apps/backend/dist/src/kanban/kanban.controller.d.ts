import { KanbanService } from './kanban.service';
import { CreatePipelineDto, CreateDealDto, UpdateDealStatusDto } from '@crm/types';
export declare class KanbanController {
    private readonly kanbanService;
    constructor(kanbanService: KanbanService);
    createPipeline(req: any, dto: CreatePipelineDto): Promise<{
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
    getPipelines(req: any): Promise<({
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
    createDeal(req: any, dto: CreateDealDto): Promise<{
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
    updateDeal(req: any, id: string, dto: UpdateDealStatusDto): Promise<{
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
