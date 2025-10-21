import { IsNotEmpty, IsNumber, IsPositive, IsString, Min } from 'class-validator';

export class CreateMachineDto {
  @IsNotEmpty()
  @IsString()
  hostname: string;

  @IsNotEmpty()
  @IsString()
  password: string;

  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  cpuCores: number;

  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  memorySize: number;

  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  diskSize: number;

  @IsNotEmpty()
  @IsString()
  os: string;
}

export class MachineResponseDto {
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
