import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateContactDto, UpdateContactDto } from '@crm/types';

@Injectable()
export class ContactsService {
    constructor(private prisma: PrismaService) { }

    async create(tenantId: string, dto: CreateContactDto) {
        if (dto.email) {
            const existing = await this.prisma.contact.findFirst({
                where: { tenantId, email: dto.email }
            });
            if (existing) {
                throw new ConflictException('Contact with this email already exists');
            }
        }

        return this.prisma.contact.create({
            data: {
                name: dto.name,
                email: dto.email,
                phone: dto.phone,
                tags: dto.tags || [],
                tenantId,
            },
        });
    }

    async findAll(tenantId: string) {
        return this.prisma.contact.findMany({
            where: { tenantId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(tenantId: string, id: string) {
        const contact = await this.prisma.contact.findFirst({
            where: { id, tenantId },
        });
        if (!contact) {
            throw new NotFoundException('Contact not found');
        }
        return contact;
    }

    async update(tenantId: string, id: string, dto: UpdateContactDto) {
        await this.findOne(tenantId, id); // Ensure existence and ownership

        if (dto.email) {
            const existing = await this.prisma.contact.findFirst({
                where: {
                    tenantId,
                    email: dto.email,
                    NOT: { id }
                }
            });
            if (existing) {
                throw new ConflictException('Another contact with this email already exists');
            }
        }

        return this.prisma.contact.update({
            where: { id },
            data: {
                ...dto,
            },
        });
    }

    async remove(tenantId: string, id: string) {
        await this.findOne(tenantId, id); // Ensure existence and ownership
        return this.prisma.contact.delete({
            where: { id },
        });
    }
}
