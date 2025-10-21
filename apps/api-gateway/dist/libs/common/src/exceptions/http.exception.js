"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MachineCreationFailedException = exports.MachineNotFoundException = exports.ExpiredTokenException = exports.InvalidTokenException = exports.InvalidCredentialsException = exports.UserNotFoundException = exports.UserAlreadyExistsException = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
class UserAlreadyExistsException extends common_1.HttpException {
    constructor() {
        super(constants_1.ErrorMessages.USER_ALREADY_EXISTS, common_1.HttpStatus.CONFLICT);
    }
}
exports.UserAlreadyExistsException = UserAlreadyExistsException;
class UserNotFoundException extends common_1.HttpException {
    constructor() {
        super(constants_1.ErrorMessages.USER_NOT_FOUND, common_1.HttpStatus.NOT_FOUND);
    }
}
exports.UserNotFoundException = UserNotFoundException;
class InvalidCredentialsException extends common_1.HttpException {
    constructor() {
        super(constants_1.ErrorMessages.INVALID_CREDENTIALS, common_1.HttpStatus.UNAUTHORIZED);
    }
}
exports.InvalidCredentialsException = InvalidCredentialsException;
class InvalidTokenException extends common_1.HttpException {
    constructor() {
        super(constants_1.ErrorMessages.INVALID_TOKEN, common_1.HttpStatus.UNAUTHORIZED);
    }
}
exports.InvalidTokenException = InvalidTokenException;
class ExpiredTokenException extends common_1.HttpException {
    constructor() {
        super(constants_1.ErrorMessages.EXPIRED_TOKEN, common_1.HttpStatus.UNAUTHORIZED);
    }
}
exports.ExpiredTokenException = ExpiredTokenException;
class MachineNotFoundException extends common_1.HttpException {
    constructor() {
        super(constants_1.ErrorMessages.MACHINE_NOT_FOUND, common_1.HttpStatus.NOT_FOUND);
    }
}
exports.MachineNotFoundException = MachineNotFoundException;
class MachineCreationFailedException extends common_1.HttpException {
    constructor(message = constants_1.ErrorMessages.MACHINE_CREATION_FAILED) {
        super(message, common_1.HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
exports.MachineCreationFailedException = MachineCreationFailedException;
//# sourceMappingURL=http.exception.js.map