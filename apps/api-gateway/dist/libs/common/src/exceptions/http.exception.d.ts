import { HttpException } from '@nestjs/common';
export declare class UserAlreadyExistsException extends HttpException {
    constructor();
}
export declare class UserNotFoundException extends HttpException {
    constructor();
}
export declare class InvalidCredentialsException extends HttpException {
    constructor();
}
export declare class InvalidTokenException extends HttpException {
    constructor();
}
export declare class ExpiredTokenException extends HttpException {
    constructor();
}
export declare class MachineNotFoundException extends HttpException {
    constructor();
}
export declare class MachineCreationFailedException extends HttpException {
    constructor(message?: string);
}
