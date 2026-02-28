import { Injectable } from '@nestjs/common';
import { ExternalProductDto } from '../dto/external-product.dto';
import { RandomUtil } from '../../../util/random.util';

@Injectable()
export class SteamSoftwareProviderService {

  fetchProducts(): ExternalProductDto[] {
    // generate random software data
    return Array.from({ length: RandomUtil.getRandomInt(4, 10) }).map(
      (_, idx) => {
        const software = {
          licenseKey: RandomUtil.getRandomString(16),
          name: `Software ${idx + 1}`,
          vendor: `Vendor ${RandomUtil.getRandomString(4)}`,
          description: RandomUtil.getRandomString(30),
          price: RandomUtil.getRandomInt(20, 300),
          currency: 'USD',
          available: Math.random() > 0.1,
          last_updated: new Date(
            Date.now() - RandomUtil.getRandomInt(0, 10000000),
          ),
        };

        const dto: ExternalProductDto = {
          name: software.name,
          description: `${software.description} (by ${software.vendor})`,
          price: software.price,
          currency: software.currency,
          availability: software.available,
          provider: 'steam',
          externalId: software.licenseKey,
          lastUpdated: software.last_updated,
        };
        return dto;
      },
    );
  }
}
