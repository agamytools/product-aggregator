import { ValidationError, ValidationPipe } from '@nestjs/common';
import { ClassValidatorUtil } from './class-validator.util';
import { ValidationAppException } from '../exception/validation-app.exception';

export const validatorPipe = new ValidationPipe({
  whitelist: true,
  transform: true,
  stopAtFirstError: false,
  exceptionFactory: (validationErrors: ValidationError[]) => {
    const errors = ClassValidatorUtil.buildValidationErrors(validationErrors);
    throw new ValidationAppException({ errors });
  },
});
