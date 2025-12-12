import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User, Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async findOne(email: string): Promise<User | null> {
        return this.prisma.user.findUnique({
            where: { email },
            include: { tenant: true },
        });
    }

    async create(data: Prisma.UserCreateInput): Promise<User> {
        return this.prisma.user.create({
            data,
        });
    }

    async createWithTenant(user: Prisma.UserCreateInput, tenant: Prisma.TenantCreateInput): Promise<User> {
        return this.prisma.user.create({
            data: {
                ...user,
                tenant: {
                    create: tenant
                }
            }
        })
    }
    async findAll() {
        return this.prisma.user.findMany({
            include: { tenant: true },
            orderBy: { createdAt: 'desc' }
        });
    }

    async getTeam(tenantId: string) {
        return this.prisma.user.findMany({
            where: { tenantId },
            orderBy: { createdAt: 'desc' }
        });
    }

    async inviteUser(tenantId: string, email: string, name: string, role: string, password?: string) {
        const passwordToHash = password || 'changeme123';
        const hashedPassword = await bcrypt.hash(passwordToHash, 10);

        return this.prisma.user.create({
            data: {
                email,
                name,
                password: hashedPassword,
                tenantId,
                role: role as any
            }
        });
    }

    async update(id: string, data: any) {
        if (data.password) {
            data.password = await bcrypt.hash(data.password, 10);
        }
        return this.prisma.user.update({
            where: { id },
            data
        });
    }

    async delete(id: string) {
        return this.prisma.user.delete({
            where: { id }
        });
    }
}
