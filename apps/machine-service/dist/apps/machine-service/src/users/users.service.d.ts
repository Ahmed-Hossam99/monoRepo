import { Model } from 'mongoose';
import { User } from '@vm-platform/database';
export declare class UsersService {
    private readonly userModel;
    constructor(userModel: Model<User>);
    findById(id: string): Promise<User>;
    createUser(userData: Partial<User>): Promise<User>;
    userExists(userId: string): Promise<boolean>;
}
