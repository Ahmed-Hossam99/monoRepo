import { Model } from 'mongoose';
import { User } from '@vm-platform/database';
import { RegisterDto } from '@vm-platform/common';
export declare class UsersService {
    private readonly userModel;
    constructor(userModel: Model<User>);
    create(registerDto: RegisterDto): Promise<User>;
    findByUsername(username: string): Promise<User>;
    findById(id: string): Promise<User>;
    updateRefreshToken(userId: string, refreshToken: string | null): Promise<void>;
    validateRefreshToken(userId: string, refreshToken: string): Promise<boolean>;
    private hashPassword;
}
