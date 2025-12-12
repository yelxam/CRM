import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class TenantsService {
    constructor(private prisma: PrismaService) { }

    async findAll() {
        return this.prisma.tenant.findMany({
            include: {
                _count: {
                    select: { users: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
    }

    async findOne(id: string) {
        return this.prisma.tenant.findUnique({
            where: { id }
        });
    }

    async update(id: string, data: any) {
        return this.prisma.tenant.update({
            where: { id },
            data
        });
    }

    async create(data: Prisma.TenantCreateInput) {
        return this.prisma.tenant.create({
            data
        });
    }

    async delete(id: string) {
        return this.prisma.tenant.delete({
            where: { id }
        });
    }
}
