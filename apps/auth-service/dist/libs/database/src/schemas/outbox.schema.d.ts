import { Document } from 'mongoose';
export declare enum OutboxEventStatus {
    PENDING = "pending",
    PROCESSING = "processing",
    COMPLETED = "completed",
    FAILED = "failed"
}
export declare class Outbox extends Document {
    aggregateId: string;
    aggregateType: string;
    eventType: string;
    payload: Record<string, any>;
    status: OutboxEventStatus;
    errorMessage: string;
    retryCount: number;
    createdAt: Date;
    updatedAt: Date;
    processedAt: Date;
}
export declare const OutboxSchema: import("mongoose").Schema<Outbox, import("mongoose").Model<Outbox, any, any, any, Document<unknown, any, Outbox> & Outbox & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Outbox, Document<unknown, {}, import("mongoose").FlatRecord<Outbox>> & import("mongoose").FlatRecord<Outbox> & {
    _id: import("mongoose").Types.ObjectId;
}>;
