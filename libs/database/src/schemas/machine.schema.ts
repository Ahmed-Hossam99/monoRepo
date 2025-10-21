import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { MachineStatus } from '@vm-platform/common';

@Schema({
  timestamps: true,
  toJSON: {
    transform: (_, ret) => {
      ret.id = ret._id;
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  },
})
export class Machine extends Document {
  @Prop({ required: true })
  hostname: string;

  @Prop({ required: true })
  cpuCores: number;

  @Prop({ required: true })
  memorySize: number;

  @Prop({ required: true })
  diskSize: number;

  @Prop({ required: true })
  os: string;

  @Prop({ 
    type: String, 
    enum: Object.values(MachineStatus), 
    default: MachineStatus.CREATING 
  })
  status: MachineStatus;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  userId: string;

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const MachineSchema = SchemaFactory.createForClass(Machine);
