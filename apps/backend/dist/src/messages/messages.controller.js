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
exports.MessagesController = void 0;
const common_1 = require("@nestjs/common");
const messages_service_1 = require("./messages.service");
const passport_1 = require("@nestjs/passport");
const types_1 = require("@crm/types");
const baileys_service_1 = require("./baileys.service");
let MessagesController = class MessagesController {
    messagesService;
    baileysService;
    constructor(messagesService, baileysService) {
        this.messagesService = messagesService;
        this.baileysService = baileysService;
    }
    sendMessage(req, dto) {
        return this.messagesService.sendMessage(req.user.tenantId, req.user.id, dto);
    }
    async getConversations(req) {
        return this.messagesService.getConversations(req.user.tenantId);
    }
    createInstance(req, body) {
        return this.baileysService.createInstance(req.user.tenantId, body.name);
    }
    getInstances(req) {
        return this.baileysService.getInstances(req.user.tenantId);
    }
    deleteInstance(id) {
        return this.baileysService.deleteInstance(id);
    }
    getQrCode(id) {
        return this.baileysService.getQrCode(id);
    }
    getMessages(req, contactId) {
        return this.messagesService.getMessages(req.user.tenantId, contactId);
    }
};
exports.MessagesController = MessagesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, types_1.CreateMessageDto]),
    __metadata("design:returntype", void 0)
], MessagesController.prototype, "sendMessage", null);
__decorate([
    (0, common_1.Get)('conversations'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MessagesController.prototype, "getConversations", null);
__decorate([
    (0, common_1.Post)('unofficial/instances'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], MessagesController.prototype, "createInstance", null);
__decorate([
    (0, common_1.Get)('unofficial/instances'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MessagesController.prototype, "getInstances", null);
__decorate([
    (0, common_1.Delete)('unofficial/instances/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MessagesController.prototype, "deleteInstance", null);
__decorate([
    (0, common_1.Get)('unofficial/instances/:id/qr'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MessagesController.prototype, "getQrCode", null);
__decorate([
    (0, common_1.Get)(':contactId'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('contactId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], MessagesController.prototype, "getMessages", null);
exports.MessagesController = MessagesController = __decorate([
    (0, common_1.Controller)('messages'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('jwt')),
    __metadata("design:paramtypes", [messages_service_1.MessagesService,
        baileys_service_1.BaileysService])
], MessagesController);
//# sourceMappingURL=messages.controller.js.map