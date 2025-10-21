import { Model } from 'mongoose';
import { Outbox } from '@vm-platform/database';
interface CreateOutboxEventDto {
    aggregateId: string;
    aggregateType: string;
    eventType: string;
    payload: Record<string, any>;
}
export declare class OutboxService {
    private readonly outboxModel;
    private readonly logger;
    constructor(outboxModel: Model<Outbox>);
    createOutboxEvent(createOutboxEventDto: CreateOutboxEventDto): Promise<Outbox>;
    getPendingEvents(limit?: number): Promise<Outbox[]>;
    markEventAsProcessing(eventId: string): Promise<void>;
    markEventAsCompleted(eventId: string): Promise<void>;
    markEventAsFailed(eventId: string, errorMessage: string): Promise<void>;
}
export {};
