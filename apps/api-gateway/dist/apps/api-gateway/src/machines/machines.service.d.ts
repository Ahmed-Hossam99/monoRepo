import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { CreateMachineDto, PaginationDto } from '@vm-platform/common';
export declare class MachinesService {
    private readonly httpService;
    private readonly configService;
    private readonly machineServiceUrl;
    constructor(httpService: HttpService, configService: ConfigService);
    createMachine(token: string, createMachineDto: CreateMachineDto): Promise<any>;
    getMachines(token: string, paginationDto: PaginationDto): Promise<any>;
    getMachineById(token: string, id: string): Promise<any>;
    private handleError;
}
