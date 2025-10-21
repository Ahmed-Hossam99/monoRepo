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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const bcrypt = require("bcrypt");
const database_1 = require("@vm-platform/database");
const common_2 = require("@vm-platform/common");
let UsersService = class UsersService {
    constructor(userModel) {
        this.userModel = userModel;
    }
    async create(registerDto) {
        const { username, email, password } = registerDto;
        const existingUser = await this.userModel.findOne({
            $or: [{ username }, { email }],
        });
        if (existingUser) {
            throw new common_2.UserAlreadyExistsException();
        }
        const hashedPassword = await this.hashPassword(password);
        const newUser = new this.userModel({
            username,
            email,
            password: hashedPassword,
        });
        return newUser.save();
    }
    async findByUsername(username) {
        const user = await this.userModel.findOne({ username });
        if (!user) {
            throw new common_2.UserNotFoundException();
        }
        return user;
    }
    async findById(id) {
        const user = await this.userModel.findById(id);
        if (!user) {
            throw new common_2.UserNotFoundException();
        }
        return user;
    }
    async updateRefreshToken(userId, refreshToken) {
        const hashedRefreshToken = refreshToken ? await this.hashPassword(refreshToken) : null;
        await this.userModel.findByIdAndUpdate(userId, {
            refreshToken: hashedRefreshToken,
        });
    }
    async validateRefreshToken(userId, refreshToken) {
        const user = await this.findById(userId);
        if (!user || !user.refreshToken) {
            return false;
        }
        return bcrypt.compare(refreshToken, user.refreshToken);
    }
    async hashPassword(password) {
        const salt = await bcrypt.genSalt();
        return bcrypt.hash(password, salt);
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(database_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], UsersService);
//# sourceMappingURL=users.service.js.map