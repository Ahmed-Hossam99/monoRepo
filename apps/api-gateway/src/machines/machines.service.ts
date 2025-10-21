import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { CreateMachineDto, PaginationDto } from '@vm-platform/common';

@Injectable()
export class MachinesService {
  private readonly machineServiceUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.machineServiceUrl = this.configService.get<string>('MACHINE_SERVICE_URL');
  }

  async createMachine(token: string, createMachineDto: CreateMachineDto) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.machineServiceUrl}/machines`,
          createMachineDto,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        ),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async getMachines(token: string, paginationDto: PaginationDto) {
    try {
      const { page, limit } = paginationDto;
      const response = await firstValueFrom(
        this.httpService.get(
          `${this.machineServiceUrl}/machines?page=${page}&limit=${limit}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        ),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async getMachineById(token: string, id: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(
          `${this.machineServiceUrl}/machines/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        ),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error: any) {
    if (error.response) {
      const { status, data } = error.response;
      throw new HttpException(
        data.message || 'An error occurred',
        status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
    throw new HttpException(
      'Service unavailable',
      HttpStatus.SERVICE_UNAVAILABLE,
    );
  }
}
