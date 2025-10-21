import { AuthService } from './auth.service';
import { RegisterDto, LoginDto, RefreshTokenDto, TokensDto } from '@vm-platform/common';
import { User } from '@vm-platform/database';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<User>;
    login(loginDto: LoginDto): Promise<TokensDto>;
    refreshTokens(refreshTokenDto: RefreshTokenDto): Promise<TokensDto>;
    validateToken(user: User): Promise<{
        id: any;
        username: string;
        email: string;
    }>;
}
