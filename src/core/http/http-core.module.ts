import { Module } from '@nestjs/common';
import { HttpResponseService } from './response/http-response.service';

@Module({
  providers: [HttpResponseService],
  exports: [HttpResponseService],
})
export class HttpCoreModule {}
