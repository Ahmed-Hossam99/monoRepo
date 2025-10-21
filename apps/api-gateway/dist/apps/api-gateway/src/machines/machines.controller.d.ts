import { MachinesService } from './machines.service';
import { CreateMachineDto, PaginationDto } from '@vm-platform/common';
export declare class MachinesController {
    private readonly machinesService;
    constructor(machinesService: MachinesService);
    createMachine(authHeader: string, createMachineDto: CreateMachineDto): Promise<any>;
    getMachines(authHeader: string, paginationDto: PaginationDto): Promise<any>;
    getMachine(authHeader: string, id: string): Promise<any>;
    private extractTokenFromHeader;
}
