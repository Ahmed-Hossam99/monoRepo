import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, ClientSession } from 'mongoose';
import { Outbox, OutboxEventStatus } from '@vm-platform/database';

interface CreateInboxEventDto {
  aggregateId: string;
  aggregateType: string;
  eventType: string;
  payload: Record<string, any>;
}

@Injectable()
export class InboxService {
  private readonly logger = new Logger(InboxService.name);

  constructor(
    @InjectModel(Outbox.name) private readonly outboxModel: Model<Outbox>,
  ) {}

  async createInboxEvent(
    createInboxEventDto: CreateInboxEventDto,
    session?: ClientSession,
  ): Promise<Outbox> {
    const inboxEvent = new this.outboxModel({
      ...createInboxEventDto,
      status: OutboxEventStatus.PENDING,
    });

    this.logger.log(`Created inbox event: ${inboxEvent.eventType} for ${inboxEvent.aggregateType} ${inboxEvent.aggregateId}`);
    
    if (session) {
      return inboxEvent.save({ session });
    }
    
    return inboxEvent.save();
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
