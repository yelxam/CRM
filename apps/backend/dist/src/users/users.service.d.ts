import { PrismaService } from '../prisma/prisma.service';
import { User, Prisma } from '@prisma/client';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    findOne(email: string): Promise<User | null>;
    create(data: Prisma.UserCreateInput): Promise<User>;
    createWithTenant(user: Prisma.UserCreateInput, tenant: Prisma.TenantCreateInput): Promise<User>;
    findAll(): Promise<({
        tenant: {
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
        } | null;
    } & {
        id: string;
        email: string;
        password: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string | null;
        teamId: string | null;
    })[]>;
    getTeam(tenantId: string): Promise<{
        id: string;
        email: string;
        password: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string | null;
        teamId: string | null;
    }[]>;
    inviteUser(tenantId: string, email: string, name: string, role: string, password?: string): Promise<{
        id: string;
        email: string;
        password: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string | null;
        teamId: string | null;
    }>;
    update(id: string, data: any): Promise<{
        id: string;
        email: string;
        password: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string | null;
        teamId: string | null;
    }>;
    delete(id: string): Promise<{
        id: string;
        email: string;
        password: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string | null;
        teamId: string | null;
    }>;
}
