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
var WhatsappService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WhatsappService = void 0;
const common_1 = require("@nestjs/common");
let WhatsappService = WhatsappService_1 = class WhatsappService {
    logger = new common_1.Logger(WhatsappService_1.name);
    connectionStatus = 'DISCONNECTED';
    qrCode = null;
    constructor() {
        this.logger.log('WhatsappService initialized (Mocked Mode)');
    }
    async connect(tenantId) {
        this.logger.log(`Connecting WhatsApp for tenant ${tenantId}...`);
        this.connectionStatus = 'CONNECTING';
        setTimeout(() => {
            this.qrCode = 'mock-qr-code-data-' + Date.now();
            this.logger.log('QR Code generated (Mock)');
        }, 1000);
        setTimeout(() => {
            this.connectionStatus = 'CONNECTED';
            this.qrCode = null;
            this.logger.log('WhatsApp Connected (Mock)');
        }, 15000);
        return { status: 'initiating', message: 'Connection process started. Poll for status.' };
    }
    getStatus(tenantId) {
        return {
            status: this.connectionStatus,
            qrCode: this.qrCode
        };
    }
    async disconnect(tenantId) {
        this.connectionStatus = 'DISCONNECTED';
        this.qrCode = null;
        return { status: 'disconnected' };
    }
};
exports.WhatsappService = WhatsappService;
exports.WhatsappService = WhatsappService = WhatsappService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], WhatsappService);
//# sourceMappingURL=whatsapp.service.js.map