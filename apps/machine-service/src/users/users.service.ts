import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '@vm-platform/database';
import { UserNotFoundException } from '@vm-platform/common';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
  ) {}

  async findById(id: string): Promise<User> {
    const user = await this.userModel.findById(id);
    
    if (!user) {
      throw new UserNotFoundException();
    }
    
    return user;
  }

  async createUser(userData: Partial<User>): Promise<User> {
    const newUser = new this.userModel(userData);
    return newUser.save();
  }

  async userExists(userId: string): Promise<boolean> {
    const count = await this.userModel.countDocuments({ _id: userId });
    return count > 0;
  }
}
