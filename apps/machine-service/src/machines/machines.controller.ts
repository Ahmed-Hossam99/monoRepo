import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Param, 
  Query, 
  UseGuards, 
  Headers 
} from '@nestjs/common';
import { MachinesService } from './machines.service';
import { 
  CreateMachineDto, 
  PaginationDto, 
  ServiceRoutes 
} from '@vm-platform/common';
import { AuthGuard } from '../guards/auth.guard';

@Controller(ServiceRoutes.MACHINE.BASE)
@UseGuards(AuthGuard)
export class MachinesController {
  constructor(private readonly machinesService: MachinesService) {}

  @Post()
  async createMachine(
    @Headers('user-id') userId: string,
    @Body() createMachineDto: CreateMachineDto,
  ) {
    return this.machinesService.createMachine(userId, createMachineDto);
  }

  @Get()
  async getMachines(
    @Headers('user-id') userId: string,
    @Query() paginationDto: PaginationDto,
  ) {
    return this.machinesService.getMachinesByUserId(userId, paginationDto);
  }

  @Get(':id')
  async getMachine(
    @Headers('user-id') userId: string,
    @Param('id') id: string,
  ) {
    return this.machinesService.getMachineById(id, userId);
  }
}
