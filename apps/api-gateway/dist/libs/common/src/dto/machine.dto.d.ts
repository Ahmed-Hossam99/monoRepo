export declare class CreateMachineDto {
    hostname: string;
    password: string;
    cpuCores: number;
    memorySize: number;
    diskSize: number;
    os: string;
}
export declare class MachineResponseDto {
    id: string;
    hostname: string;
    cpuCores: number;
    memorySize: number;
    diskSize: number;
    os: string;
    status: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
}
