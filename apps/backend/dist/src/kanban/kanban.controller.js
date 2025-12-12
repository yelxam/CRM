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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KanbanController = void 0;
const common_1 = require("@nestjs/common");
const kanban_service_1 = require("./kanban.service");
const passport_1 = require("@nestjs/passport");
const types_1 = require("@crm/types");
let KanbanController = class KanbanController {
    kanbanService;
    constructor(kanbanService) {
        this.kanbanService = kanbanService;
    }
    createPipeline(req, dto) {
        return this.kanbanService.createPipeline(req.user.tenantId, dto);
    }
    getPipelines(req) {
        return this.kanbanService.getPipelines(req.user.tenantId);
    }
    createDeal(req, dto) {
        return this.kanbanService.createDeal(req.user.tenantId, dto);
    }
    updateDeal(req, id, dto) {
        return this.kanbanService.updateDealStage(req.user.tenantId, id, dto);
    }
};
exports.KanbanController = KanbanController;
__decorate([
    (0, common_1.Post)('pipelines'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, types_1.CreatePipelineDto]),
    __metadata("design:returntype", void 0)
], KanbanController.prototype, "createPipeline", null);
__decorate([
    (0, common_1.Get)('pipelines'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], KanbanController.prototype, "getPipelines", null);
__decorate([
    (0, common_1.Post)('deals'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, types_1.CreateDealDto]),
    __metadata("design:returntype", void 0)
], KanbanController.prototype, "createDeal", null);
__decorate([
    (0, common_1.Patch)('deals/:id'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, types_1.UpdateDealStatusDto]),
    __metadata("design:returntype", void 0)
], KanbanController.prototype, "updateDeal", null);
exports.KanbanController = KanbanController = __decorate([
    (0, common_1.Controller)('kanban'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __metadata("design:paramtypes", [kanban_service_1.KanbanService])
], KanbanController);
//# sourceMappingURL=kanban.controller.js.map