import { Controller, Get, Post, Body, UseGuards, Request, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('users')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    @Roles(Role.SUPERADMIN)
    findAll() {
        return this.usersService.findAll();
    }

    @Get('team')
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    getTeam(@Request() req: any) {
        if (req.user.role === Role.SUPERADMIN && !req.user.tenantId) return []; // Superadmin without tenant
        return this.usersService.getTeam(req.user.tenantId);
    }

    async invite(@Request() req: any, @Body() body: { email: string; name: string; role?: string; password?: string }) {
        return this.usersService.inviteUser(req.user.tenantId, body.email, body.name, body.role || 'USER', body.password);
    }

    @Patch(':id')
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    update(@Param('id') id: string, @Body() body: any) {
        // TODO: Add check if ADMIN is updating user from same tenant
        return this.usersService.update(id, body);
    }

    @Delete(':id')
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    remove(@Param('id') id: string) {
        // TODO: Add check if ADMIN is deleting user from same tenant
        return this.usersService.delete(id);
    }
}
