import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { MachinesController } from './machines.controller';
import { MachinesService } from './machines.service';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [HttpModule, AuthModule],
  controllers: [MachinesController],
  providers: [MachinesService],
})
export class MachinesModule {}
