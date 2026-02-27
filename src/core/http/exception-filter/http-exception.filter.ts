import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { Response } from 'express';
import { HttpResponseService } from '../response/http-response.service';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  constructor(private readonly httpResponseService: HttpResponseService) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    const httpResponse = this.httpResponseService
      .setException(exception as Error)
      .build();
    response.status(httpResponse.status).json(httpResponse);
  }
}
