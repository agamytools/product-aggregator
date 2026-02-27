import { Module } from '@nestjs/common';
import { AppConfigModule } from './core/config/config.module';
import { ProductModule } from './domain/product/product.module';
import { AppHttpModule } from './core/http/app-http.module';

const coreModules = [AppConfigModule, AppHttpModule];
const domainModules = [ProductModule];

@Module({
  imports: [...coreModules, ...domainModules],
  controllers: [],
})
export class AppModule {}
