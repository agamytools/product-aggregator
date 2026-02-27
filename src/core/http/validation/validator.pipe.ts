import { ValidationError, ValidationPipe } from '@nestjs/common';
import { ValidationAppException } from '../exception/validation-app.exception';
import { buildValidationErrors } from './class-validator.util';

export const validatorPipe = new ValidationPipe({
  whitelist: true,
  transform: true,
  stopAtFirstError: false,
  exceptionFactory: (validationErrors: ValidationError[]) => {
    throw new ValidationAppException({
      errors: buildValidationErrors(validationErrors),
    });
  },
});
