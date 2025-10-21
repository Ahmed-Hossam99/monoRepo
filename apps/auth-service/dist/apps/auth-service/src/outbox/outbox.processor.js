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
var OutboxProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OutboxProcessor = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const schedule_1 = require("@nestjs/schedule");
const axios_1 = require("@nestjs/axios");
const outbox_service_1 = require("./outbox.service");
let OutboxProcessor = OutboxProcessor_1 = class OutboxProcessor {
    constructor(outboxService, configService, httpService) {
        this.outboxService = outboxService;
        this.configService = configService;
        this.httpService = httpService;
        this.logger = new common_1.Logger(OutboxProcessor_1.name);
        this.isProcessing = false;
        this.machineServiceUrl = this.configService.get('MACHINE_SERVICE_URL');
    }
    async processOutboxEvents() {
        if (this.isProcessing) {
            return;
        }
        this.isProcessing = true;
        try {
            const pendingEvents = await this.outboxService.getPendingEvents();
            if (pendingEvents.length === 0) {
                return;
            }
            this.logger.log(`Processing ${pendingEvents.length} outbox events`);
            for (const event of pendingEvents) {
                try {
                    await this.outboxService.markEventAsProcessing(event._id.toString());
                    switch (event.eventType) {
                        case 'UserCreated':
                            await this.handleUserCreatedEvent(event);
                            break;
                        default:
                            this.logger.warn(`Unknown event type: ${event.eventType}`);
                    }
                    await this.outboxService.markEventAsCompleted(event._id.toString());
                    this.logger.log(`Successfully processed event: ${event._id}`);
                }
                catch (error) {
                    this.logger.error(`Failed to process event ${event._id}: ${error.message}`);
                    await this.outboxService.markEventAsFailed(event._id.toString(), error.message);
                }
            }
        }
        catch (error) {
            this.logger.error(`Error in outbox processor: ${error.message}`);
        }
        finally {
            this.isProcessing = false;
        }
    }
    async handleUserCreatedEvent(event) {
        try {
            this.logger.log(`User created: ${JSON.stringify(event.payload)}`);
        }
        catch (error) {
            this.logger.error(`Failed to handle UserCreated event: ${error.message}`);
            throw error;
        }
    }
};
exports.OutboxProcessor = OutboxProcessor;
__decorate([
    (0, schedule_1.Interval)(5000),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], OutboxProcessor.prototype, "processOutboxEvents", null);
exports.OutboxProcessor = OutboxProcessor = OutboxProcessor_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [outbox_service_1.OutboxService,
        config_1.ConfigService,
        axios_1.HttpService])
], OutboxProcessor);
//# sourceMappingURL=outbox.processor.js.map