import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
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
    getTeam(req: any): Promise<{
        id: string;
        email: string;
        password: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string | null;
        teamId: string | null;
    }[]> | never[];
    invite(req: any, body: {
        email: string;
        name: string;
        role?: string;
        password?: string;
    }): Promise<{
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
    update(id: string, body: any): Promise<{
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
    remove(id: string): Promise<{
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
