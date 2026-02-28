import { Module } from '@nestjs/common';
import { PrismaService } from './db/prisma.service';
import { ProductRepository } from './repository/product.repository';

@Module({
  providers: [PrismaService, ProductRepository],
  exports: [ProductRepository],
})
export class DbModule {}
