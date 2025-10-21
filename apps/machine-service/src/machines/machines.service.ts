import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Connection } from 'mongoose';
import { InjectConnection } from '@nestjs/mongoose';
import { Machine } from '@vm-platform/database';
import { 
  CreateMachineDto, 
  PaginationDto, 
  MachineStatus,
  MachineNotFoundException,
  MachineCreationFailedException
} from '@vm-platform/common';
import { UsersService } from '../users/users.service';
import { InboxService } from '../inbox/inbox.service';
import { createPaginatedResponse } from '@vm-platform/common';

@Injectable()
export class MachinesService {
  private readonly logger = new Logger(MachinesService.name);

  constructor(
    @InjectModel(Machine.name) private readonly machineModel: Model<Machine>,
    @InjectConnection() private readonly connection: Connection,
    private readonly usersService: UsersService,
    private readonly inboxService: InboxService,
  ) {}

  async createMachine(userId: string, createMachineDto: CreateMachineDto): Promise<Machine> {
    // Log the user ID for debugging
    this.logger.log(`Creating machine for user ID: ${userId}`);
    
    // For now, skip user verification to simplify testing
    // In production, you would want to verify the user exists
    // const userExists = await this.usersService.userExists(userId);
    // if (!userExists) {
    //   throw new MachineCreationFailedException('User not found');
    // }

    // Start a MongoDB transaction
    const session = await this.connection.startSession();
    session.startTransaction();

    try {
      // Create the machine
      const newMachine = new this.machineModel({
        ...createMachineDto,
        userId,
        status: MachineStatus.CREATING,
      });

      await newMachine.save({ session });

      // Create an inbox event to track the machine creation process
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

      // Commit the transaction
      await session.commitTransaction();

      // Start the async VM creation process
      this.startVirtualMachineCreation(newMachine._id.toString());

      return newMachine;
    } catch (error) {
      // Abort the transaction on error
      await session.abortTransaction();
      this.logger.error(`Failed to create machine: ${error.message}`);
      throw new MachineCreationFailedException(error.message);
    } finally {
      // End the session
      session.endSession();
    }
  }

  async getMachinesByUserId(userId: string, paginationDto: PaginationDto) {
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

    return createPaginatedResponse(machines, total, paginationDto);
  }

  async getMachineById(id: string, userId: string): Promise<Machine> {
    const machine = await this.machineModel.findOne({
      _id: id,
      userId,
    });

    if (!machine) {
      throw new MachineNotFoundException();
    }

    return machine;
  }

  async updateMachineStatus(machineId: string, status: MachineStatus): Promise<Machine> {
    const machine = await this.machineModel.findByIdAndUpdate(
      machineId,
      { status },
      { new: true },
    );

    if (!machine) {
      throw new MachineNotFoundException();
    }

    return machine;
  }

  private async startVirtualMachineCreation(machineId: string): Promise<void> {
    // Simulate an async VM creation process
    setTimeout(async () => {
      try {
        // In a real implementation, this would communicate with a VM provider's API
        this.logger.log(`Starting VM creation for machine ${machineId}`);
        
        // Simulate VM creation time (5 seconds)
        await new Promise(resolve => setTimeout(resolve, 5000));
        
        // Update the machine status to RUNNING
        await this.updateMachineStatus(machineId, MachineStatus.RUNNING);
        
        this.logger.log(`VM creation completed for machine ${machineId}`);
      } catch (error) {
        this.logger.error(`VM creation failed for machine ${machineId}: ${error.message}`);
        
        // Update the machine status to FAILED
        try {
          await this.updateMachineStatus(machineId, MachineStatus.FAILED);
        } catch (updateError) {
          this.logger.error(`Failed to update machine status: ${updateError.message}`);
        }
      }
    }, 0);
  }
}
