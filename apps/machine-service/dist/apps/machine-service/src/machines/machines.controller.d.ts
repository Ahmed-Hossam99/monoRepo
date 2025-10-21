import { MachinesService } from './machines.service';
import { CreateMachineDto, PaginationDto } from '@vm-platform/common';
export declare class MachinesController {
    private readonly machinesService;
    constructor(machinesService: MachinesService);
    createMachine(userId: string, createMachineDto: CreateMachineDto): Promise<import("@vm-platform/database").Machine>;
    getMachines(userId: string, paginationDto: PaginationDto): Promise<import("@vm-platform/common").PaginatedResponseDto<import("mongoose").Document<unknown, {}, import("@vm-platform/database").Machine> & import("@vm-platform/database").Machine & {
        _id: import("mongoose").Types.ObjectId;
    }>>;
    getMachine(userId: string, id: string): Promise<import("@vm-platform/database").Machine>;
}
