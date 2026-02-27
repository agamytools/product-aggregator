import {
  CallHandler,
  ExecutionContext,
  HttpStatus,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { HttpResponseService } from '../response/http-response.service';
import { HttpCodeConst } from '../const/http-code.const';
import { Response } from 'express';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  constructor(private readonly httpResponseService: HttpResponseService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const response = context.switchToHttp().getResponse<Response>();

    return next
      .handle()
      .pipe(
        map((data: unknown): unknown =>
          this.handleStandardResponse(response, data),
        ),
      );
  }

  private handleStandardResponse(response: Response, data: unknown): unknown {
    const resBody = this.httpResponseService
      .setData(data)
      .setStatus(HttpStatus.OK)
      .setCode(HttpCodeConst.SUCCESS)
      .setDevMessage(null)
      .setErrors([]);

    if (data && typeof data === 'object' && 'message' in data) {
      resBody.setMessage((data as { message: string }).message);
    }

    response.status(resBody.getStatus());

    return resBody.build();
  }
}
