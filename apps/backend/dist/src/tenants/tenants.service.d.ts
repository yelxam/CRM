import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
export declare class TenantsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<({
        _count: {
            users: number;
        };
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
        brandName: string | null;
        brandLogo: string | null;
        primaryColor: string | null;
        metaAccessToken: string | null;
        metaPhoneNumberId: string | null;
        metaWabaId: string | null;
        webhookVerifyToken: string | null;
        openAiApiKey: string | null;
    })[]>;
    findOne(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
        brandName: string | null;
        brandLogo: string | null;
        primaryColor: string | null;
        metaAccessToken: string | null;
        metaPhoneNumberId: string | null;
        metaWabaId: string | null;
        webhookVerifyToken: string | null;
        openAiApiKey: string | null;
    } | null>;
    update(id: string, data: any): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
        brandName: string | null;
        brandLogo: string | null;
        primaryColor: string | null;
        metaAccessToken: string | null;
        metaPhoneNumberId: string | null;
        metaWabaId: string | null;
        webhookVerifyToken: string | null;
        openAiApiKey: string | null;
    }>;
    create(data: Prisma.TenantCreateInput): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
        brandName: string | null;
        brandLogo: string | null;
        primaryColor: string | null;
        metaAccessToken: string | null;
        metaPhoneNumberId: string | null;
        metaWabaId: string | null;
        webhookVerifyToken: string | null;
        openAiApiKey: string | null;
    }>;
    delete(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
        brandName: string | null;
        brandLogo: string | null;
        primaryColor: string | null;
        metaAccessToken: string | null;
        metaPhoneNumberId: string | null;
        metaWabaId: string | null;
        webhookVerifyToken: string | null;
        openAiApiKey: string | null;
    }>;
}
