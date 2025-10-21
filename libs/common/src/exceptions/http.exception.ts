import { HttpException, HttpStatus } from '@nestjs/common';
import { ErrorMessages } from '../constants';

export class UserAlreadyExistsException extends HttpException {
  constructor() {
    super(ErrorMessages.USER_ALREADY_EXISTS, HttpStatus.CONFLICT);
  }
}

export class UserNotFoundException extends HttpException {
  constructor() {
    super(ErrorMessages.USER_NOT_FOUND, HttpStatus.NOT_FOUND);
  }
}

export class InvalidCredentialsException extends HttpException {
  constructor() {
    super(ErrorMessages.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
  }
}

export class InvalidTokenException extends HttpException {
  constructor() {
    super(ErrorMessages.INVALID_TOKEN, HttpStatus.UNAUTHORIZED);
  }
}

export class ExpiredTokenException extends HttpException {
  constructor() {
    super(ErrorMessages.EXPIRED_TOKEN, HttpStatus.UNAUTHORIZED);
  }
}

export class MachineNotFoundException extends HttpException {
  constructor() {
    super(ErrorMessages.MACHINE_NOT_FOUND, HttpStatus.NOT_FOUND);
  }
}

export class MachineCreationFailedException extends HttpException {
  constructor(message = ErrorMessages.MACHINE_CREATION_FAILED) {
    super(message, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}
