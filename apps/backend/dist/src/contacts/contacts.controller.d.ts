import { ContactsService } from './contacts.service';
import { CreateContactDto, UpdateContactDto } from '@crm/types';
export declare class ContactsController {
    private readonly contactsService;
    constructor(contactsService: ContactsService);
    create(req: any, createContactDto: CreateContactDto): Promise<{
        id: string;
        email: string | null;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        phone: string | null;
        tags: string[];
    }>;
    findAll(req: any): Promise<{
        id: string;
        email: string | null;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        phone: string | null;
        tags: string[];
    }[]>;
    findOne(req: any, id: string): Promise<{
        id: string;
        email: string | null;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        phone: string | null;
        tags: string[];
    }>;
    update(req: any, id: string, updateContactDto: UpdateContactDto): Promise<{
        id: string;
        email: string | null;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
        phone: string | null;
        tags: string[];
    }>;
    remove(req: any, id: string): Promise<{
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
