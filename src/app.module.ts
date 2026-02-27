import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { AppConfigModule } from './core/config/config.module';
import { HttpExceptionFilter } from './core/http/exception-filter/http-exception.filter';

@Module({
  imports: [AppConfigModule],
  controllers: [],
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}
