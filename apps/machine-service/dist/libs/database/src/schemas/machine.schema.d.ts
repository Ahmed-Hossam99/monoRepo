import { Document, Schema as MongooseSchema } from 'mongoose';
import { MachineStatus } from '@vm-platform/common';
export declare class Machine extends Document {
    hostname: string;
    cpuCores: number;
    memorySize: number;
    diskSize: number;
    os: string;
    status: MachineStatus;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const MachineSchema: MongooseSchema<Machine, import("mongoose").Model<Machine, any, any, any, Document<unknown, any, Machine> & Machine & {
    _id: import("mongoose").Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Machine, Document<unknown, {}, import("mongoose").FlatRecord<Machine>> & import("mongoose").FlatRecord<Machine> & {
    _id: import("mongoose").Types.ObjectId;
}>;
