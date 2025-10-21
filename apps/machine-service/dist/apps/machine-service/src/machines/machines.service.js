"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var MachinesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MachinesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const mongoose_3 = require("@nestjs/mongoose");
const database_1 = require("@vm-platform/database");
const common_2 = require("@vm-platform/common");
const users_service_1 = require("../users/users.service");
const inbox_service_1 = require("../inbox/inbox.service");
const common_3 = require("@vm-platform/common");
let MachinesService = MachinesService_1 = class MachinesService {
    constructor(machineModel, connection, usersService, inboxService) {
        this.machineModel = machineModel;
        this.connection = connection;
        this.usersService = usersService;
        this.inboxService = inboxService;
        this.logger = new common_1.Logger(MachinesService_1.name);
    }
    async createMachine(userId, createMachineDto) {
        const userExists = await this.usersService.userExists(userId);
        if (!userExists) {
            throw new common_2.MachineCreationFailedException('User not found');
        }
        const session = await this.connection.startSession();
        session.startTransaction();
        try {
            const newMachine = new this.machineModel(Object.assign(Object.assign({}, createMachineDto), { userId, status: common_2.MachineStatus.CREATING }));
            await newMachine.save({ session });
            await this.inboxService.createInboxEvent({
                aggregateId: newMachine._id.toString(),
                aggregateType: 'Machine',
                eventType: 'MachineCreationRequested',
                payload: {
                    machineId: newMachine._id.toString(),
                    userId,
                    hostname: createMachineDto.hostname,
                    cpuCores: createMachineDto.cpuCores,
                    memorySize: createMachineDto.memorySize,
                    diskSize: createMachineDto.diskSize,
                    os: createMachineDto.os,
                },
            }, session);
            await session.commitTransaction();
            this.startVirtualMachineCreation(newMachine._id.toString());
            return newMachine;
        }
        catch (error) {
            await session.abortTransaction();
            this.logger.error(`Failed to create machine: ${error.message}`);
            throw new common_2.MachineCreationFailedException(error.message);
        }
        finally {
            session.endSession();
        }
    }
    async getMachinesByUserId(userId, paginationDto) {
        const { page = 1, limit = 10 } = paginationDto;
        const skip = (page - 1) * limit;
        const [machines, total] = await Promise.all([
            this.machineModel
                .find({ userId })
                .skip(skip)
                .limit(limit)
                .sort({ createdAt: -1 })
                .exec(),
            this.machineModel.countDocuments({ userId }),
        ]);
        return (0, common_3.createPaginatedResponse)(machines, total, paginationDto);
    }
    async getMachineById(id, userId) {
        const machine = await this.machineModel.findOne({
            _id: id,
            userId,
        });
        if (!machine) {
            throw new common_2.MachineNotFoundException();
        }
        return machine;
    }
    async updateMachineStatus(machineId, status) {
        const machine = await this.machineModel.findByIdAndUpdate(machineId, { status }, { new: true });
        if (!machine) {
            throw new common_2.MachineNotFoundException();
        }
        return machine;
    }
    async startVirtualMachineCreation(machineId) {
        setTimeout(async () => {
            try {
                this.logger.log(`Starting VM creation for machine ${machineId}`);
                await new Promise(resolve => setTimeout(resolve, 5000));
                await this.updateMachineStatus(machineId, common_2.MachineStatus.RUNNING);
                this.logger.log(`VM creation completed for machine ${machineId}`);
            }
            catch (error) {
                this.logger.error(`VM creation failed for machine ${machineId}: ${error.message}`);
                try {
                    await this.updateMachineStatus(machineId, common_2.MachineStatus.FAILED);
                }
                catch (updateError) {
                    this.logger.error(`Failed to update machine status: ${updateError.message}`);
                }
            }
        }, 0);
    }
};
exports.MachinesService = MachinesService;
exports.MachinesService = MachinesService = MachinesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(database_1.Machine.name)),
    __param(1, (0, mongoose_3.InjectConnection)()),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Connection,
        users_service_1.UsersService,
        inbox_service_1.InboxService])
], MachinesService);
//# sourceMappingURL=machines.service.js.map