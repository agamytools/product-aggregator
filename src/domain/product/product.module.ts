import { Module } from '@nestjs/common';
import { ProductControllerV1 } from './controller/product.controller.v1';
import { ProductService } from './service/product.service';
import { DbModule } from '../../core/data/db.module';

@Module({
  imports: [DbModule],
  controllers: [ProductControllerV1],
  providers: [ProductService],
})
export class ProductModule {}
