import { HttpStatus, Injectable } from '@nestjs/common';
import { HttpCodeConst } from '../const/http-code.const';
import { HttpStatusConst } from '../const/http-status.const';
import { AppResponseDto } from '../dto/app-response.dto';
import { ValidationErrorDto } from '../dto/validation-error.dto';
import { BaseAppException } from '../exception/base-app.exception';
import { ValidationAppException } from '../exception/validation-app.exception';

@Injectable()
export class HttpResponseService {
  private response: AppResponseDto = this.fresh();

  private fresh(): AppResponseDto {
    return {
      data: null,
      message: null,
      code: HttpCodeConst.SUCCESS,
      devMessage: null,
      errors: [],
      status: HttpStatusConst.OK,
    };
  }

  setData(data: unknown): this {
    this.response.data = data;
    return this;
  }

  setMessage(message: string): this {
    this.response.message = message;
    return this;
  }

  setCode(code: HttpCodeConst): this {
    this.response.code = code;
    return this;
  }

  setStatus(status: number): this {
    this.response.status = status;
    return this;
  }

  setDevMessage(devMessage: string | null): this {
    this.response.devMessage = devMessage;
    return this;
  }

  setErrors(errors: ValidationErrorDto[]): this {
    this.response.errors = errors;
    return this;
  }

  setException(exception: Error): this {
    this.response = this.fresh();

    if (!(exception instanceof BaseAppException)) {
      this.response.status = HttpStatusConst.INTERNAL_SERVER_ERROR;
      this.response.code = HttpCodeConst.INTERNAL_SERVER_ERROR;
      this.response.message = 'general.INTERNAL_SERVER_ERROR';
      this.response.devMessage = this.formatExceptionMessage(exception);
      return this;
    }

    if (exception instanceof ValidationAppException) {
      this.response.errors = exception.errors ?? [];
    }

    this.response.status = exception.getStatus();
    this.response.code = exception.code;

    if (exception.translateMessage) {
      this.response.message = exception.message;
      this.response.devMessage = this.formatExceptionMessage(exception);
      return this;
    }

    const status = exception.getStatus();
    if (status === HttpStatusConst.NOT_FOUND) {
      this.response.code = HttpCodeConst.URL_NOT_FOUND;
      this.response.message = 'general.URL_NOT_FOUND';
    } else if (status === HttpStatus.BAD_REQUEST) {
      this.response.code = HttpCodeConst.BAD_REQUEST;
      this.response.message = 'general.BAD_REQUEST';
    } else {
      this.response.code = HttpCodeConst.INTERNAL_SERVER_ERROR;
      this.response.message = 'general.INTERNAL_SERVER_ERROR';
    }
    this.response.devMessage = this.formatExceptionMessage(exception);

    return this;
  }

  build(): AppResponseDto {
    const result = { ...this.response };
    if (!result.errors?.length) delete result.errors;
    if (result.devMessage === null) delete result.devMessage;
    if (!result.message) delete result.message;
    this.response = this.fresh();
    return result;
  }

  getStatus(): number {
    return this.response.status;
  }

  private formatExceptionMessage(exception: Error): string {
    const err = exception as unknown as Record<string, unknown>;
    let msg = `name: ${exception.name}, message: ${exception.message}, stack: ${exception.stack ?? ''}`;
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    if (err['code']) msg += `, code: ${String(err['code'])}`;
    if (err['errors']) msg += `, errors: ${JSON.stringify(err['errors'])}`;
    // eslint-disable-next-line @typescript-eslint/no-base-to-string
    if (err['sql']) msg += `, sql: ${String(err['sql'])}`;
    return msg;
  }
}
