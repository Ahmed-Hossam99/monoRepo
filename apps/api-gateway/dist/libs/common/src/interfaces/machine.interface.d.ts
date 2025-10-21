export declare enum MachineStatus {
    CREATING = "creating",
    RUNNING = "running",
    STOPPED = "stopped",
    FAILED = "failed"
}
export interface IMachine {
    id: string;
    hostname: string;
    cpuCores: number;
    memorySize: number;
    diskSize: number;
    os: string;
    status: MachineStatus;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
}
