"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ContactsService = class ContactsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(tenantId, dto) {
        if (dto.email) {
            const existing = await this.prisma.contact.findFirst({
                where: { tenantId, email: dto.email }
            });
            if (existing) {
                throw new common_1.ConflictException('Contact with this email already exists');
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
    async findAll(tenantId) {
        return this.prisma.contact.findMany({
            where: { tenantId },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(tenantId, id) {
        const contact = await this.prisma.contact.findFirst({
            where: { id, tenantId },
        });
        if (!contact) {
            throw new common_1.NotFoundException('Contact not found');
        }
        return contact;
    }
    async update(tenantId, id, dto) {
        await this.findOne(tenantId, id);
        if (dto.email) {
            const existing = await this.prisma.contact.findFirst({
                where: {
                    tenantId,
                    email: dto.email,
                    NOT: { id }
                }
            });
            if (existing) {
                throw new common_1.ConflictException('Another contact with this email already exists');
            }
        }
        return this.prisma.contact.update({
            where: { id },
            data: {
                ...dto,
            },
        });
    }
    async remove(tenantId, id) {
        await this.findOne(tenantId, id);
        return this.prisma.contact.delete({
            where: { id },
        });
    }
};
exports.ContactsService = ContactsService;
exports.ContactsService = ContactsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ContactsService);
//# sourceMappingURL=contacts.service.js.map