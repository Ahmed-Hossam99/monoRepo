import { Model, Connection } from 'mongoose';
import { Machine } from '@vm-platform/database';
import { CreateMachineDto, PaginationDto, MachineStatus } from '@vm-platform/common';
import { UsersService } from '../users/users.service';
import { InboxService } from '../inbox/inbox.service';
export declare class MachinesService {
    private readonly machineModel;
    private readonly connection;
    private readonly usersService;
    private readonly inboxService;
    private readonly logger;
    constructor(machineModel: Model<Machine>, connection: Connection, usersService: UsersService, inboxService: InboxService);
    createMachine(userId: string, createMachineDto: CreateMachineDto): Promise<Machine>;
    getMachinesByUserId(userId: string, paginationDto: PaginationDto): Promise<import("@vm-platform/common").PaginatedResponseDto<import("mongoose").Document<unknown, {}, Machine> & Machine & {
        _id: import("mongoose").Types.ObjectId;
    }>>;
    getMachineById(id: string, userId: string): Promise<Machine>;
    updateMachineStatus(machineId: string, status: MachineStatus): Promise<Machine>;
    private startVirtualMachineCreation;
}
