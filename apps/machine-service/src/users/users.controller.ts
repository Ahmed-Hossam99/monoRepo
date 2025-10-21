import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('internal/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async createUser(@Body() userData: any) {
    return this.usersService.createUser({
      _id: userData.userId,
      username: userData.username,
      email: userData.email,
      password: 'placeholder', // Not used for authentication in this service
    });
  }
}
