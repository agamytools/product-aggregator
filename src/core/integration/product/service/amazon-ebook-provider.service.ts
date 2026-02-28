import { Injectable } from '@nestjs/common';
import { ExternalProductDto } from '../dto/external-product.dto';
import { RandomUtil } from '../../../util/random.util';

@Injectable()
export class AmazonEbookProviderService {
  private static readonly ASINS = [
    'B01N5AX61W',
    'B07PGL2ZSL',
    'B00X4WHP5E',
    'B08CFSZLQ4',
    'B09V4MXBSN',
    'B07FZ8S74R',
    'B01M0K0DL2',
    'B07H7Q5Y7T',
    'B00K1X1A6C',
    'B08N5WRWNW',
    'B07Y5WQ7Z2',
    'B01N6S4A2U',
    'B00ZV9RDKK',
    'B07D7Q7Q7Q',
    'B01N5Q7Q7Q',
  ];

  fetchProducts(): ExternalProductDto[] {
    // generate random e-book data
    return Array.from({ length: RandomUtil.getRandomInt(5, 12) }).map(() => {
      const asin =
        AmazonEbookProviderService.ASINS[
          RandomUtil.getRandomInt(
            0,
            AmazonEbookProviderService.ASINS.length - 1,
          )
        ];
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
