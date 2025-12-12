import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@crm/types';

@Controller('teams')
@UseGuards(AuthGuard('jwt'))
export class TeamsController {
    constructor(private readonly teamsService: TeamsService) { }

    @Post()
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    create(@Request() req: any, @Body() body: { name: string; description?: string }) {
        return this.teamsService.create(req.user.tenantId, body.name, body.description);
    }

    @Get()
    findAll(@Request() req: any) {
        return this.teamsService.findAll(req.user.tenantId);
    }

    @Post(':id/assign')
    @Roles(Role.ADMIN, Role.SUPERADMIN)
    assign(@Param('id') teamId: string, @Body() body: { userId: string }) {
        return this.teamsService.assignUser(teamId, body.userId);
    }
}
