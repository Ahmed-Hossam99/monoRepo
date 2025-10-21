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
var OutboxService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OutboxService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const database_1 = require("@vm-platform/database");
let OutboxService = OutboxService_1 = class OutboxService {
    constructor(outboxModel) {
        this.outboxModel = outboxModel;
        this.logger = new common_1.Logger(OutboxService_1.name);
    }
    async createOutboxEvent(createOutboxEventDto) {
        const outboxEvent = new this.outboxModel(Object.assign(Object.assign({}, createOutboxEventDto), { status: database_1.OutboxEventStatus.PENDING }));
        this.logger.log(`Created outbox event: ${outboxEvent.eventType} for ${outboxEvent.aggregateType} ${outboxEvent.aggregateId}`);
        return outboxEvent.save();
    }
    async getPendingEvents(limit = 10) {
        return this.outboxModel
            .find({
            status: database_1.OutboxEventStatus.PENDING,
            retryCount: { $lt: 5 },
        })
            .sort({ createdAt: 1 })
            .limit(limit)
            .exec();
    }
    async markEventAsProcessing(eventId) {
        await this.outboxModel.findByIdAndUpdate(eventId, {
            status: database_1.OutboxEventStatus.PROCESSING,
        });
    }
    async markEventAsCompleted(eventId) {
        await this.outboxModel.findByIdAndUpdate(eventId, {
            status: database_1.OutboxEventStatus.COMPLETED,
            processedAt: new Date(),
        });
    }
    async markEventAsFailed(eventId, errorMessage) {
        await this.outboxModel.findByIdAndUpdate(eventId, {
            status: database_1.OutboxEventStatus.FAILED,
            errorMessage,
            $inc: { retryCount: 1 },
        });
    }
};
exports.OutboxService = OutboxService;
exports.OutboxService = OutboxService = OutboxService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(database_1.Outbox.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], OutboxService);
//# sourceMappingURL=outbox.service.js.map