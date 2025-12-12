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
exports.AgentsService = void 0;
const common_1 = require("@nestjs/common");
const messages_service_1 = require("../messages/messages.service");
const ai_service_1 = require("../ai/ai.service");
let AgentsService = class AgentsService {
    messagesService;
    aiService;
    constructor(messagesService, aiService) {
        this.messagesService = messagesService;
        this.aiService = aiService;
    }
    async processMessage(tenantId, contactId, content) {
        const reply = await this.aiService.generateText(tenantId, content);
        if (reply) {
            await this.messagesService.sendMessage(tenantId, 'AI_BOT_ID', {
                contactId,
                content: reply,
                channel: 'WHATSAPP'
            });
        }
    }
};
exports.AgentsService = AgentsService;
exports.AgentsService = AgentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [messages_service_1.MessagesService,
        ai_service_1.AiService])
], AgentsService);
//# sourceMappingURL=agents.service.js.map