import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateContactDto, UpdateContactDto } from '@crm/types';

@Controller('contacts')
@UseGuards(AuthGuard('jwt'))
export class ContactsController {
    constructor(private readonly contactsService: ContactsService) { }

    @Post()
    create(@Request() req: any, @Body() createContactDto: CreateContactDto) {
        return this.contactsService.create(req.user.tenantId, createContactDto);
    }

    @Get()
    findAll(@Request() req: any) {
        return this.contactsService.findAll(req.user.tenantId);
    }

    @Get(':id')
    findOne(@Request() req: any, @Param('id') id: string) {
        return this.contactsService.findOne(req.user.tenantId, id);
    }

    @Patch(':id')
    update(@Request() req: any, @Param('id') id: string, @Body() updateContactDto: UpdateContactDto) {
        return this.contactsService.update(req.user.tenantId, id, updateContactDto);
    }

    @Delete(':id')
    remove(@Request() req: any, @Param('id') id: string) {
        return this.contactsService.remove(req.user.tenantId, id);
    }
}
