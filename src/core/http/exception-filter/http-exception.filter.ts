import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { Request, Response } from 'express';
import { ModuleRef } from '@nestjs/core';
import { RequestUtil } from '../request/request.util';
import { HttpResponseService } from '../response/http-response.service';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  constructor(private moduleRef: ModuleRef) {}

  catch(exception: Error, host: ArgumentsHost) {
    const httpResponseService = this.moduleRef.get(HttpResponseService, {
      // get request-scoped service
      strict: false,
    });
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const requestId = RequestUtil.getRequestId(request);

    const response = ctx.getResponse<Response>();

    const resBody = httpResponseService.setException(exception).build();

    response.header('x-request-id', requestId);

    return response.status(resBody.status).json(resBody);
  }
}
