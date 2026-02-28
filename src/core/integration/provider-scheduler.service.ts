import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { AppLogger } from '../shared/logger/app.logger';
import { AmazonEbookProviderService } from './product/service/amazon-ebook-provider.service';
import { SteamSoftwareProviderService } from './product/service/steam-software-provider.service';
import { UdemyCourseProviderService } from './product/service/udemy-course-provider.service';

@Injectable()
export class ProviderSchedulerService {
  constructor(
    private readonly amazon: AmazonEbookProviderService,
    private readonly steam: SteamSoftwareProviderService,
    private readonly udemy: UdemyCourseProviderService,
  ) {}

  @Cron(CronExpression.EVERY_5_MINUTES)
  async pollAllProviders() {
    AppLogger.log('Polling all providers...');
    const results = await Promise.allSettled([
      this.amazon.fetchProducts(),
      this.steam.fetchProducts(),
      this.udemy.fetchProducts(),
    ]);
    const providers: {
      amazon: { data: any[]; error: any };
      steam: { data: any[]; error: any };
      udemy: { data: any[]; error: any };
    } = {
      amazon: {
        data: [],
        error: null,
      },
      steam: {
        data: [],
        error: null,
      },
      udemy: {
        data: [],
        error: null,
      },
    };
    results.forEach((result, idx) => {
      if (result.status === 'fulfilled') {
        AppLogger.log(
          `Provider ${idx + 1} returned ${result.value.length} products.`,
        );
        if (idx === 0) {
          providers.amazon.data = result.value;
        } else if (idx === 1) {
          providers.steam.data = result.value;
        } else if (idx === 2) {
          providers.udemy.data = result.value;
        }
      } else {
        AppLogger.error(`Provider ${idx + 1} failed: ${result.reason}`);
        if (idx === 0) {
          providers.amazon.error = result.reason as string;
        } else if (idx === 1) {
          providers.steam.error = result.reason as string;
        } else if (idx === 2) {
          providers.udemy.error = result.reason as string;
        }
      }
    });
    return providers;
  }
}
