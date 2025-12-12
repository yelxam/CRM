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
exports.KanbanService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let KanbanService = class KanbanService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createPipeline(tenantId, dto) {
        return this.prisma.pipeline.create({
            data: {
                name: dto.name,
                tenantId,
                stages: {
                    create: [
                        { name: 'New', order: 0 },
                        { name: 'Qualified', order: 1 },
                        { name: 'Negotiation', order: 2 },
                        { name: 'Won', order: 3 },
                        { name: 'Lost', order: 4 },
                    ]
                }
            },
            include: { stages: true }
        });
    }
    async getPipelines(tenantId) {
        return this.prisma.pipeline.findMany({
            where: { tenantId },
            include: {
                stages: {
                    orderBy: { order: 'asc' },
                    include: {
                        deals: {
                            include: { assignee: true }
                        }
                    }
                }
            }
        });
    }
    async createDeal(tenantId, dto) {
        return this.prisma.deal.create({
            data: {
                title: dto.title,
                value: dto.value || 0,
                priority: dto.priority || 'MEDIUM',
                tenantId,
                stageId: dto.stageId,
            }
        });
    }
    async updateDealStage(tenantId, dealId, dto) {
        const deal = await this.prisma.deal.findFirst({
            where: { id: dealId, tenantId }
        });
        if (!deal) {
            throw new common_1.NotFoundException('Deal not found');
        }
        return this.prisma.deal.update({
            where: { id: dealId },
            data: { stageId: dto.stageId }
        });
    }
};
exports.KanbanService = KanbanService;
exports.KanbanService = KanbanService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], KanbanService);
//# sourceMappingURL=kanban.service.js.map