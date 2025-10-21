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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const bcrypt = require("bcrypt");
const users_service_1 = require("../users/users.service");
const outbox_service_1 = require("../outbox/outbox.service");
const common_2 = require("@vm-platform/common");
let AuthService = class AuthService {
    constructor(usersService, jwtService, configService, outboxService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.configService = configService;
        this.outboxService = outboxService;
    }
    async register(registerDto) {
        const user = await this.usersService.create(registerDto);
        await this.outboxService.createOutboxEvent({
            aggregateId: user._id.toString(),
            aggregateType: 'User',
            eventType: 'UserCreated',
            payload: {
                userId: user._id.toString(),
                username: user.username,
                email: user.email,
            },
        });
        return user;
    }
    async login(loginDto) {
        const { username, password } = loginDto;
        const user = await this.usersService.findByUsername(username);
        const isPasswordValid = await this.validatePassword(password, user.password);
        if (!isPasswordValid) {
            throw new common_2.InvalidCredentialsException();
        }
        const tokens = await this.generateTokens(user);
        await this.usersService.updateRefreshToken(user._id.toString(), tokens.refreshToken);
        return tokens;
    }
    async refreshTokens(refreshTokenDto) {
        const { refreshToken } = refreshTokenDto;
        const decoded = this.jwtService.decode(refreshToken);
        if (!decoded || !decoded.sub) {
            throw new common_2.InvalidCredentialsException();
        }
        const isRefreshTokenValid = await this.usersService.validateRefreshToken(decoded.sub, refreshToken);
        if (!isRefreshTokenValid) {
            throw new common_2.InvalidCredentialsException();
        }
        const user = await this.usersService.findById(decoded.sub);
        const tokens = await this.generateTokens(user);
        await this.usersService.updateRefreshToken(user._id.toString(), tokens.refreshToken);
        return tokens;
    }
    async validateUser(username, password) {
        try {
            const user = await this.usersService.findByUsername(username);
            const isPasswordValid = await this.validatePassword(password, user.password);
            if (isPasswordValid) {
                const _a = user.toObject(), { password, refreshToken } = _a, result = __rest(_a, ["password", "refreshToken"]);
                return result;
            }
            return null;
        }
        catch (error) {
            return null;
        }
    }
    async validateJwtPayload(payload) {
        try {
            const user = await this.usersService.findById(payload.sub);
            return user;
        }
        catch (error) {
            return null;
        }
    }
    async validatePassword(plainPassword, hashedPassword) {
        return bcrypt.compare(plainPassword, hashedPassword);
    }
    async generateTokens(user) {
        const payload = {
            sub: user._id.toString(),
            username: user.username,
        };
        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload),
            this.jwtService.signAsync(payload, {
                secret: this.configService.get('JWT_SECRET'),
                expiresIn: this.configService.get('JWT_REFRESH_EXPIRATION', '7d'),
            }),
        ]);
        return {
            accessToken,
            refreshToken,
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService,
        config_1.ConfigService,
        outbox_service_1.OutboxService])
], AuthService);
//# sourceMappingURL=auth.service.js.map