"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MachinesModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const database_1 = require("@vm-platform/database");
const machines_service_1 = require("./machines.service");
const machines_controller_1 = require("./machines.controller");
const users_module_1 = require("../users/users.module");
const inbox_module_1 = require("../inbox/inbox.module");
let MachinesModule = class MachinesModule {
};
exports.MachinesModule = MachinesModule;
exports.MachinesModule = MachinesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: database_1.Machine.name, schema: database_1.MachineSchema },
            ]),
            users_module_1.UsersModule,
            inbox_module_1.InboxModule,
        ],
        controllers: [machines_controller_1.MachinesController],
        providers: [machines_service_1.MachinesService],
        exports: [machines_service_1.MachinesService],
    })
], MachinesModule);
//# sourceMappingURL=machines.module.js.map