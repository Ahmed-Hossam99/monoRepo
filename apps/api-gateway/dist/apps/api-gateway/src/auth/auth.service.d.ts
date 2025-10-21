import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { RegisterDto, LoginDto, RefreshTokenDto } from '@vm-platform/common';
export declare class AuthService {
    private readonly httpService;
    private readonly configService;
    private readonly authServiceUrl;
    constructor(httpService: HttpService, configService: ConfigService);
    register(registerDto: RegisterDto): Promise<any>;
    login(loginDto: LoginDto): Promise<any>;
    refreshTokens(refreshTokenDto: RefreshTokenDto): Promise<any>;
    validateToken(token: string): Promise<any>;
    private handleError;
}
