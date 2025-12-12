import { PrismaService } from '../prisma/prisma.service';
import { CreateContactDto, UpdateContactDto } from '@crm/types';
export declare class ContactsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(tenantId: string, dto: CreateContactDto): Promise<{
        id: string;
        email: string | null;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        phone: string | null;
        tags: string[];
    }>;
    findAll(tenantId: string): Promise<{
        id: string;
        email: string | null;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        phone: string | null;
        tags: string[];
    }[]>;
    findOne(tenantId: string, id: string): Promise<{
        id: string;
        email: string | null;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        phone: string | null;
        tags: string[];
    }>;
    update(tenantId: string, id: string, dto: UpdateContactDto): Promise<{
        id: string;
        email: string | null;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        phone: string | null;
        tags: string[];
    }>;
    remove(tenantId: string, id: string): Promise<{
        id: string;
        email: string | null;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        phone: string | null;
        tags: string[];
    }>;
}
