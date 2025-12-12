import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
export declare class WorkflowsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(data: Prisma.WorkflowCreateInput): Prisma.Prisma__WorkflowClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        description: string | null;
        nodes: Prisma.JsonValue;
        edges: Prisma.JsonValue;
        active: boolean;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findAll(): Prisma.PrismaPromise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        description: string | null;
        nodes: Prisma.JsonValue;
        edges: Prisma.JsonValue;
        active: boolean;
    }[]>;
    findOne(id: string): Prisma.Prisma__WorkflowClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        description: string | null;
        nodes: Prisma.JsonValue;
        edges: Prisma.JsonValue;
        active: boolean;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, data: Prisma.WorkflowUpdateInput): Prisma.Prisma__WorkflowClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        description: string | null;
        nodes: Prisma.JsonValue;
        edges: Prisma.JsonValue;
        active: boolean;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: string): Prisma.Prisma__WorkflowClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        description: string | null;
        nodes: Prisma.JsonValue;
        edges: Prisma.JsonValue;
        active: boolean;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    execute(workflowId: string, input: any): Promise<void>;
    private executeGraph;
}
