import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Machine, MachineSchema } from '@vm-platform/database';
import { MachinesService } from './machines.service';
import { MachinesController } from './machines.controller';
import { UsersModule } from '../users/users.module';
import { InboxModule } from '../inbox/inbox.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Machine.name, schema: MachineSchema },
    ]),
    UsersModule,
    InboxModule,
  ],
  controllers: [MachinesController],
  providers: [MachinesService],
  exports: [MachinesService],
})
export class MachinesModule {}
