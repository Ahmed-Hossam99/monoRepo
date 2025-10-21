import { Controller, Post, Body, UseGuards, Get, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RegisterDto, LoginDto, RefreshTokenDto, TokensDto } from '@vm-platform/common';
import { User } from '@vm-platform/database';
import { ServiceRoutes } from '@vm-platform/common';
import { CurrentUser } from '@vm-platform/common';

@Controller(ServiceRoutes.AUTH.BASE)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post(ServiceRoutes.AUTH.REGISTER)
  async register(@Body() registerDto: RegisterDto): Promise<User> {
    return this.authService.register(registerDto);
  }

  @UseGuards(LocalAuthGuard)
  @Post(ServiceRoutes.AUTH.LOGIN)
  async login(@Body() loginDto: LoginDto): Promise<TokensDto> {
    return this.authService.login(loginDto);
  }

  @Post(ServiceRoutes.AUTH.REFRESH)
  async refreshTokens(@Body() refreshTokenDto: RefreshTokenDto): Promise<TokensDto> {
    return this.authService.refreshTokens(refreshTokenDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get(ServiceRoutes.AUTH.VALIDATE)
  async validateToken(@CurrentUser() user: User) {
    return { 
      id: user._id,
      username: user.username,
      email: user.email
    };
  }
}
