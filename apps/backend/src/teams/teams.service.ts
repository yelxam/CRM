import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TeamsService {
    constructor(private prisma: PrismaService) { }

    async create(tenantId: string, name: string, description?: string) {
        return this.prisma.team.create({
            data: {
                name,
                description,
                tenantId: tenantId
            }
        });
    }

    async findAll(tenantId: string) {
        return this.prisma.team.findMany({
            where: { tenantId: tenantId },
            include: { _count: { select: { users: true } } }
        });
    }

    async assignUser(teamId: string, userId: string) {
        return this.prisma.user.update({
            where: { id: userId },
            data: { teamId }
        });
    }
}
