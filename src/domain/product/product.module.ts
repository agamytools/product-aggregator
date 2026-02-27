import { Module } from '@nestjs/common';
import { ProductControllerV1 } from './controller/product.controller.v1';
import { ProductService } from './service/product.service';

@Module({
  controllers: [ProductControllerV1],
  providers: [ProductService],
})
export class ProductModule {}
