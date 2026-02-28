import { Module, OnModuleInit } from '@nestjs/common';
import { AppConfigModule } from './core/config/config.module';
import { ProductModule } from './domain/product/product.module';
import { AppHttpModule } from './core/http/app-http.module';
import { IntegrationModule } from './core/integration/integration.module';
import { ProviderSchedulerService } from './core/integration/provider-scheduler.service';
import { DbModule } from './core/data/db.module';

const coreModules = [
  AppConfigModule,
  AppHttpModule,
  IntegrationModule,
  DbModule,
];
const domainModules = [ProductModule];

@Module({
  imports: [...coreModules, ...domainModules],
  controllers: [],
  providers: [ProviderSchedulerService],
})
export class AppModule implements OnModuleInit {
  constructor(private readonly providerScheduler: ProviderSchedulerService) {}

  onModuleInit() {
    // Optionally trigger an immediate poll on startup
    this.providerScheduler.pollAllProviders().catch((err) => {
      console.error('Failed to poll providers on startup:', err);
    });
  }
}
