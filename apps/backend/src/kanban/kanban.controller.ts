import { Controller, Get, Post, Body, Patch, Param, UseGuards, Request } from '@nestjs/common';
import { KanbanService } from './kanban.service';
import { AuthGuard } from '@nestjs/passport';
import { CreatePipelineDto, CreateDealDto, UpdateDealStatusDto } from '@crm/types';

@Controller('kanban')
@UseGuards(AuthGuard('jwt'))
export class KanbanController {
    constructor(private readonly kanbanService: KanbanService) { }

    @Post('pipelines')
    createPipeline(@Request() req: any, @Body() dto: CreatePipelineDto) {
        return this.kanbanService.createPipeline(req.user.tenantId, dto);
    }

    @Get('pipelines')
    getPipelines(@Request() req: any) {
        return this.kanbanService.getPipelines(req.user.tenantId);
    }

    @Post('deals')
    createDeal(@Request() req: any, @Body() dto: CreateDealDto) {
        return this.kanbanService.createDeal(req.user.tenantId, dto);
    }

    @Patch('deals/:id')
    updateDeal(@Request() req: any, @Param('id') id: string, @Body() dto: UpdateDealStatusDto) {
        return this.kanbanService.updateDealStage(req.user.tenantId, id, dto);
    }
}
