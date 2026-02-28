import { Module, OnModuleInit } from '@nestjs/common';
import { ProductController } from './controller/product.controller';
import { ProductService } from './service/product.service';
import { DbModule } from '../../core/data/db.module';
import { ProviderSchedulerService } from './service/provider-scheduler.service';
import { IntegrationModule } from '../../core/integration/integration.module';

@Module({
  imports: [DbModule , IntegrationModule],
  controllers: [ProductController],
  providers: [ProductService, ProviderSchedulerService],
})
export class ProductModule implements OnModuleInit {
  constructor(private readonly providerScheduler: ProviderSchedulerService) {}

  onModuleInit() {
    // run cron job immediately on startup to ensure providers are polled at least once
    this.providerScheduler.pollAllProviders().catch((err) => {
      console.error('Failed to poll providers on startup:', err);
    });
  }
}
