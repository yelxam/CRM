import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { WorkflowsService } from './workflows.service';
import { Prisma } from '@prisma/client';

@Controller('workflows')
export class WorkflowsController {
    constructor(private readonly workflowsService: WorkflowsService) { }

    @Post()
    create(@Body() createWorkflowDto: Prisma.WorkflowCreateInput) {
        return this.workflowsService.create(createWorkflowDto);
    }

    @Get()
    findAll() {
        return this.workflowsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.workflowsService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateWorkflowDto: Prisma.WorkflowUpdateInput) {
        return this.workflowsService.update(id, updateWorkflowDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.workflowsService.remove(id);
    }
}
