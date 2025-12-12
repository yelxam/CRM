import { Controller, Get, Post, Body, UseGuards, Request, Patch, Param, Delete } from '@nestjs/common';
import { TenantsService } from './tenants.service';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('tenants')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class TenantsController {
    constructor(private readonly tenantsService: TenantsService) { }

    @Get()
    @Roles(Role.SUPERADMIN)
    findAll() {
        return this.tenantsService.findAll();
    }

    @Get('me')
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    getMe(@Request() req: any) {
        return this.tenantsService.findOne(req.user.tenantId);
    }

    @Patch('me')
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    updateMe(@Request() req: any, @Body() body: any) {
        return this.tenantsService.update(req.user.tenantId, body);
    }

    @Post()
    @Roles(Role.SUPERADMIN)
    create(@Body() body: { name: string; slug: string }) {
        return this.tenantsService.create({
            name: body.name,
            slug: body.slug
        });
    }

    @Patch(':id')
    @Roles(Role.SUPERADMIN)
    update(@Param('id') id: string, @Body() body: any) {
        return this.tenantsService.update(id, body);
    }

    @Delete(':id')
    @Roles(Role.SUPERADMIN)
    remove(@Param('id') id: string) {
        return this.tenantsService.delete(id);
    }
}
