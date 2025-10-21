import { AuthService } from './auth.service';
import { RegisterDto, LoginDto, RefreshTokenDto } from '@vm-platform/common';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<any>;
    login(loginDto: LoginDto): Promise<any>;
    refreshTokens(refreshTokenDto: RefreshTokenDto): Promise<any>;
}
