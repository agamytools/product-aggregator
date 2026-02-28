import { Injectable } from '@nestjs/common';
import { ExternalProductDto } from '../dto/external-product.dto';
import { RandomUtil } from '../../../util/random.util';

@Injectable()
export class SteamSoftwareProviderService {
  private static readonly LICENSE_KEYS = [
    'STEAM-KEY-001',
    'STEAM-KEY-002',
    'STEAM-KEY-003',
    'STEAM-KEY-004',
    'STEAM-KEY-005',
    'STEAM-KEY-006',
    'STEAM-KEY-007',
    'STEAM-KEY-008',
    'STEAM-KEY-009',
    'STEAM-KEY-010',
    'STEAM-KEY-011',
    'STEAM-KEY-012',
    'STEAM-KEY-013',
    'STEAM-KEY-014',
    'STEAM-KEY-015',
  ];

  fetchProducts(): ExternalProductDto[] {
    // generate random software data
    return Array.from({ length: RandomUtil.getRandomInt(4, 10) }).map(
      (_, idx) => {
        const licenseKey =
          SteamSoftwareProviderService.LICENSE_KEYS[
            RandomUtil.getRandomInt(
              0,
              SteamSoftwareProviderService.LICENSE_KEYS.length - 1,
            )
          ];
        const software = {
          licenseKey,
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
          externalId: licenseKey,
          lastUpdated: software.last_updated,
        };
        return dto;
      },
    );
  }
}
