import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { OutboxService } from '../outbox/outbox.service';
import { 
  RegisterDto, 
  LoginDto, 
  TokensDto, 
  RefreshTokenDto,
  JwtPayload,
  InvalidCredentialsException
} from '@vm-platform/common';
import { User } from '@vm-platform/database';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly outboxService: OutboxService,
  ) {}

  async register(registerDto: RegisterDto): Promise<User> {
    const user = await this.usersService.create(registerDto);
    
    // Create an outbox event for user creation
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

  async login(loginDto: LoginDto): Promise<TokensDto> {
    const { username, password } = loginDto;
    
    // Find user by username
    const user = await this.usersService.findByUsername(username);
    
    // Validate password
    const isPasswordValid = await this.validatePassword(password, user.password);
    
    if (!isPasswordValid) {
      throw new InvalidCredentialsException();
    }
    
    // Generate tokens
    const tokens = await this.generateTokens(user);
    
    // Update refresh token in database
    await this.usersService.updateRefreshToken(user._id.toString(), tokens.refreshToken);
    
    return tokens;
  }

  async refreshTokens(refreshTokenDto: RefreshTokenDto): Promise<TokensDto> {
    const { refreshToken } = refreshTokenDto;
    
    // Decode refresh token to get user ID
    const decoded = this.jwtService.decode(refreshToken) as JwtPayload;
    
    if (!decoded || !decoded.sub) {
      throw new InvalidCredentialsException();
    }
    
    // Validate refresh token
    const isRefreshTokenValid = await this.usersService.validateRefreshToken(
      decoded.sub,
      refreshToken,
    );
    
    if (!isRefreshTokenValid) {
      throw new InvalidCredentialsException();
    }
    
    // Find user by ID
    const user = await this.usersService.findById(decoded.sub);
    
    // Generate new tokens
    const tokens = await this.generateTokens(user);
    
    // Update refresh token in database
    await this.usersService.updateRefreshToken(user._id.toString(), tokens.refreshToken);
    
    return tokens;
  }

  async validateUser(username: string, password: string): Promise<any> {
    try {
      const user = await this.usersService.findByUsername(username);
      const isPasswordValid = await this.validatePassword(password, user.password);
      
      if (isPasswordValid) {
        const { password, refreshToken, ...result } = user.toObject();
        return result;
      }
      
      return null;
    } catch (error) {
      return null;
    }
  }

  async validateJwtPayload(payload: JwtPayload): Promise<any> {
    try {
      const user = await this.usersService.findById(payload.sub);
      return user;
    } catch (error) {
      return null;
    }
  }

  private async validatePassword(
    plainPassword: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }

  private async generateTokens(user: User): Promise<TokensDto> {
    const payload: JwtPayload = {
      sub: user._id.toString(),
      username: user.username,
    };
    
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_SECRET'),
        expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRATION', '7d'),
      }),
    ]);
    
    return {
      accessToken,
      refreshToken,
    };
  }
}
