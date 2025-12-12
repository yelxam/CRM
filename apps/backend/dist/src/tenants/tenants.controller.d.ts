import { TenantsService } from './tenants.service';
export declare class TenantsController {
    private readonly tenantsService;
    constructor(tenantsService: TenantsService);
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
    getMe(req: any): Promise<{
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
    updateMe(req: any, body: any): Promise<{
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
    create(body: {
        name: string;
        slug: string;
    }): Promise<{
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
    update(id: string, body: any): Promise<{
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
    remove(id: string): Promise<{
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
