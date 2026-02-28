import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { AmazonEbookProviderService } from '../../../core/integration/product/service/amazon-ebook-provider.service';
import { SteamSoftwareProviderService } from '../../../core/integration/product/service/steam-software-provider.service';
import { UdemyCourseProviderService } from '../../../core/integration/product/service/udemy-course-provider.service';
import { ProductRepository } from '../../../core/data/repository/product.repository';
import { AppLogger } from '../../../core/shared/logger/app.logger';
import { UuidUtil } from '../../../core/util/uuid.util';

type ProviderResults = {
  amazon: { data: ProviderData[]; error: any };
  steam: { data: ProviderData[]; error: any };
  udemy: { data: ProviderData[]; error: any };
};

type ProviderData = {
  name: string;
  description: string;
  price: number;
  currency: string;
  availability: boolean;
  provider: string;
  externalId: string;
  lastUpdated: Date;
};

@Injectable()
export class ProviderSchedulerService {
  constructor(
    private readonly amazon: AmazonEbookProviderService,
    private readonly steam: SteamSoftwareProviderService,
    private readonly udemy: UdemyCourseProviderService,
    private readonly productRepository: ProductRepository,
  ) {}

  @Cron(CronExpression.EVERY_5_MINUTES)
  async pollAllProviders() {
    AppLogger.log('Polling all providers...');
    const results = await Promise.allSettled([
      Promise.resolve(this.amazon.fetchProducts()),
      Promise.resolve(this.steam.fetchProducts()),
      Promise.resolve(this.udemy.fetchProducts()),
    ]);
    const providers: ProviderResults = {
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
    await this.saveProductsToDatabase(providers);
  }

  private async saveProductsToDatabase(providers: ProviderResults) {
    for (const providerKey of Object.keys(providers)) {
      const providerData = providers[providerKey as keyof ProviderResults];
      if (providerData.error) {
        AppLogger.error(
          `Skipping ${providerKey} products due to error: ${providerData.error}`,
        );
        continue;
      }

      // Use Promise.all for concurrent upserts
      const promises = providerData.data.map((product) =>
        this.productRepository
          .upsertProduct({
            id: UuidUtil.generateUuidV7(),
            ...product,
          })
          .catch((error) => {
            AppLogger.error(
              `Failed to save product from ${providerKey}: ${error}`,
            );
          }),
      );
      await Promise.all(promises);
    }
  }
}
