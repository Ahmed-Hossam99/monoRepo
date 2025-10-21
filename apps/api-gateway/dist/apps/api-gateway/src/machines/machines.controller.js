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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MachinesController = void 0;
const common_1 = require("@nestjs/common");
const machines_service_1 = require("./machines.service");
const common_2 = require("@vm-platform/common");
const auth_guard_1 = require("../guards/auth.guard");
let MachinesController = class MachinesController {
    constructor(machinesService) {
        this.machinesService = machinesService;
    }
    async createMachine(authHeader, createMachineDto) {
        const token = this.extractTokenFromHeader(authHeader);
        return this.machinesService.createMachine(token, createMachineDto);
    }
    async getMachines(authHeader, paginationDto) {
        const token = this.extractTokenFromHeader(authHeader);
        return this.machinesService.getMachines(token, paginationDto);
    }
    async getMachine(authHeader, id) {
        const token = this.extractTokenFromHeader(authHeader);
        return this.machinesService.getMachineById(token, id);
    }
    extractTokenFromHeader(authHeader) {
        const [type, token] = authHeader.split(' ');
        return type === 'Bearer' ? token : '';
    }
};
exports.MachinesController = MachinesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Headers)('authorization')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, common_2.CreateMachineDto]),
    __metadata("design:returntype", Promise)
], MachinesController.prototype, "createMachine", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Headers)('authorization')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, common_2.PaginationDto]),
    __metadata("design:returntype", Promise)
], MachinesController.prototype, "getMachines", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Headers)('authorization')),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], MachinesController.prototype, "getMachine", null);
exports.MachinesController = MachinesController = __decorate([
    (0, common_1.Controller)(common_2.ServiceRoutes.MACHINE.BASE),
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard),
    __metadata("design:paramtypes", [machines_service_1.MachinesService])
], MachinesController);
//# sourceMappingURL=machines.controller.js.map