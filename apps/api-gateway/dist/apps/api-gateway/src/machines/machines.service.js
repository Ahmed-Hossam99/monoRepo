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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MachinesService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const config_1 = require("@nestjs/config");
const rxjs_1 = require("rxjs");
let MachinesService = class MachinesService {
    constructor(httpService, configService) {
        this.httpService = httpService;
        this.configService = configService;
        this.machineServiceUrl = this.configService.get('MACHINE_SERVICE_URL');
    }
    async createMachine(token, createMachineDto) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`${this.machineServiceUrl}/machines`, createMachineDto, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }));
            return response.data;
        }
        catch (error) {
            this.handleError(error);
        }
    }
    async getMachines(token, paginationDto) {
        try {
            const { page, limit } = paginationDto;
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.machineServiceUrl}/machines?page=${page}&limit=${limit}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }));
            return response.data;
        }
        catch (error) {
            this.handleError(error);
        }
    }
    async getMachineById(token, id) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.machineServiceUrl}/machines/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }));
            return response.data;
        }
        catch (error) {
            this.handleError(error);
        }
    }
    handleError(error) {
        if (error.response) {
            const { status, data } = error.response;
            throw new common_1.HttpException(data.message || 'An error occurred', status || common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
        throw new common_1.HttpException('Service unavailable', common_1.HttpStatus.SERVICE_UNAVAILABLE);
    }
};
exports.MachinesService = MachinesService;
exports.MachinesService = MachinesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService,
        config_1.ConfigService])
], MachinesService);
//# sourceMappingURL=machines.service.js.map