import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class AuthGuard implements CanActivate {
  private readonly authServiceUrl: string;

  constructor(private readonly configService: ConfigService) {
    this.authServiceUrl = this.configService.get<string>('AUTH_SERVICE_URL');
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);
    
    if (!token) {
      throw new UnauthorizedException('No token provided');
    }
    
    try {
      // Validate token with Auth Service
      const response = await axios.get(`${this.authServiceUrl}/auth/validate`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      // Add user info to request
      request.user = response.data;
      
      // Make sure we have a user ID
      if (!response.data.id) {
        console.error('Auth service did not return a user ID:', response.data);
        throw new UnauthorizedException('Invalid user identification');
      }
      
      // Set user ID in headers for downstream use
      request.headers['user-id'] = response.data.id;
      
      console.log('User authenticated:', { 
        userId: response.data.id,
        username: response.data.username 
      });
      
      return true;
    } catch (error) {
      console.error('Authentication error:', error.message);
      throw new UnauthorizedException('Invalid token');
    }
  }

  private extractTokenFromHeader(request: any): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
