import { Model, ClientSession } from 'mongoose';
import { Outbox } from '@vm-platform/database';
interface CreateInboxEventDto {
    aggregateId: string;
    aggregateType: string;
    eventType: string;
    payload: Record<string, any>;
}
export declare class InboxService {
    private readonly outboxModel;
    private readonly logger;
    constructor(outboxModel: Model<Outbox>);
    createInboxEvent(createInboxEventDto: CreateInboxEventDto, session?: ClientSession): Promise<Outbox>;
    markEventAsCompleted(eventId: string): Promise<void>;
    markEventAsFailed(eventId: string, errorMessage: string): Promise<void>;
}
export {};
