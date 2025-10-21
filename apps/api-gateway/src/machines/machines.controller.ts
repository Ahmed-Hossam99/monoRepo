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
import { CreateMachineDto, PaginationDto, ServiceRoutes } from '@vm-platform/common';
import { AuthGuard } from '../guards/auth.guard';

@Controller(ServiceRoutes.MACHINE.BASE)
@UseGuards(AuthGuard)
export class MachinesController {
  constructor(private readonly machinesService: MachinesService) {}

  @Post()
  async createMachine(
    @Headers('authorization') authHeader: string,
    @Body() createMachineDto: CreateMachineDto,
  ) {
    const token = this.extractTokenFromHeader(authHeader);
    return this.machinesService.createMachine(token, createMachineDto);
  }

  @Get()
  async getMachines(
    @Headers('authorization') authHeader: string,
    @Query() paginationDto: PaginationDto,
  ) {
    const token = this.extractTokenFromHeader(authHeader);
    return this.machinesService.getMachines(token, paginationDto);
  }

  @Get(':id')
  async getMachine(
    @Headers('authorization') authHeader: string,
    @Param('id') id: string,
  ) {
    const token = this.extractTokenFromHeader(authHeader);
    return this.machinesService.getMachineById(token, id);
  }

  private extractTokenFromHeader(authHeader: string): string {
    const [type, token] = authHeader.split(' ');
    return type === 'Bearer' ? token : '';
  }
}
