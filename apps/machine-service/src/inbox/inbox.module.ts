import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Outbox, OutboxSchema } from '@vm-platform/database';
import { InboxService } from './inbox.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Outbox.name, schema: OutboxSchema },
    ]),
  ],
  providers: [InboxService],
  exports: [InboxService],
})
export class InboxModule {}
