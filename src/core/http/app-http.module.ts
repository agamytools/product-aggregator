import { Module } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { HttpCoreModule } from './http-core.module';
import { HttpExceptionFilter } from './exception-filter/http-exception.filter';
import { ResponseInterceptor } from './interceptor/request-response.interceptor';

@Module({
  imports: [HttpCoreModule],
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
  ],
})
export class AppHttpModule {}
