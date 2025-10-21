import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Outbox, OutboxEventStatus } from '@vm-platform/database';

interface CreateOutboxEventDto {
  aggregateId: string;
  aggregateType: string;
  eventType: string;
  payload: Record<string, any>;
}

@Injectable()
export class OutboxService {
  private readonly logger = new Logger(OutboxService.name);

  constructor(
    @InjectModel(Outbox.name) private readonly outboxModel: Model<Outbox>,
  ) {}

  async createOutboxEvent(createOutboxEventDto: CreateOutboxEventDto): Promise<Outbox> {
    const outboxEvent = new this.outboxModel({
      ...createOutboxEventDto,
      status: OutboxEventStatus.PENDING,
    });

    this.logger.log(`Created outbox event: ${outboxEvent.eventType} for ${outboxEvent.aggregateType} ${outboxEvent.aggregateId}`);
    
    return outboxEvent.save();
  }

  async getPendingEvents(limit = 10): Promise<Outbox[]> {
    return this.outboxModel
      .find({
        status: OutboxEventStatus.PENDING,
        retryCount: { $lt: 5 },
      })
      .sort({ createdAt: 1 })
      .limit(limit)
      .exec();
  }

  async markEventAsProcessing(eventId: string): Promise<void> {
    await this.outboxModel.findByIdAndUpdate(eventId, {
      status: OutboxEventStatus.PROCESSING,
    });
  }

  async markEventAsCompleted(eventId: string): Promise<void> {
    await this.outboxModel.findByIdAndUpdate(eventId, {
      status: OutboxEventStatus.COMPLETED,
      processedAt: new Date(),
    });
  }

  async markEventAsFailed(eventId: string, errorMessage: string): Promise<void> {
    await this.outboxModel.findByIdAndUpdate(eventId, {
      status: OutboxEventStatus.FAILED,
      errorMessage,
      $inc: { retryCount: 1 },
    });
  }
}
