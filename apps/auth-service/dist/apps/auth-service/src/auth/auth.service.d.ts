import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { OutboxService } from '../outbox/outbox.service';
import { RegisterDto, LoginDto, TokensDto, RefreshTokenDto, JwtPayload } from '@vm-platform/common';
import { User } from '@vm-platform/database';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    private readonly configService;
    private readonly outboxService;
    constructor(usersService: UsersService, jwtService: JwtService, configService: ConfigService, outboxService: OutboxService);
    register(registerDto: RegisterDto): Promise<User>;
    login(loginDto: LoginDto): Promise<TokensDto>;
    refreshTokens(refreshTokenDto: RefreshTokenDto): Promise<TokensDto>;
    validateUser(username: string, password: string): Promise<any>;
    validateJwtPayload(payload: JwtPayload): Promise<any>;
    private validatePassword;
    private generateTokens;
}
