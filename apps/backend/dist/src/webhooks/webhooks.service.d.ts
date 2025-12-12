import { PrismaService } from '../prisma/prisma.service';
import { WorkflowsService } from '../workflows/workflows.service';
export declare class WebhooksService {
    private prisma;
    private workflowsService;
    private readonly logger;
    constructor(prisma: PrismaService, workflowsService: WorkflowsService);
    handleIncoming(id: string, payload: any): Promise<{
        success: boolean;
        message: string;
        id?: undefined;
    } | {
        success: boolean;
        id: string;
        message?: undefined;
    }>;
    createConfig(tenantId: string, data: {
        name: string;
        url: string;
        events: string[];
    }): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        url: string;
        events: string[];
    }>;
    findAllConfigs(tenantId: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        url: string;
        events: string[];
    }[]>;
    deleteConfig(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        url: string;
        events: string[];
    }>;
}
