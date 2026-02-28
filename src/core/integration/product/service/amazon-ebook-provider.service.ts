// ...existing code...
import { Injectable } from '@nestjs/common';
import { ExternalProductDto } from '../dto/external-product.dto';
import { RandomUtil } from '../../../util/random.util';

@Injectable()
export class AmazonEbookProviderService {

  fetchProducts(): ExternalProductDto[] {
    // generate random e-book data
    return Array.from({ length: RandomUtil.getRandomInt(5, 12) }).map(() => {
      const asin = RandomUtil.getRandomString(10);
      const title = `E-Book: ${RandomUtil.getRandomString(8)} Vol.${RandomUtil.getRandomInt(1, 5)}`;
      const author = `Author ${RandomUtil.getRandomString(6)}`;
      const summary = `A compelling story about ${RandomUtil.getRandomString(12)}.`;
      const price = parseFloat(
        (RandomUtil.getRandomInt(499, 2999) / 100).toFixed(2),
      );
      const currency = 'USD';
      const availability = Math.random() > 0.15;
      const lastUpdated = new Date(
        Date.now() - RandomUtil.getRandomInt(0, 1000 * 60 * 60 * 24 * 30),
      );
      return {
        id: asin,
        name: title,
        description: `${summary} (by ${author})`,
        price,
        currency,
        availability,
        lastUpdated,
        provider: 'amazon',
        externalId: asin,
      };
    });
  }
}
