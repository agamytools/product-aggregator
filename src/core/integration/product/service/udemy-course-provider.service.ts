import { Injectable } from '@nestjs/common';
import { ExternalProductDto } from '../dto/external-product.dto';
import { RandomUtil } from '../../../util/random.util';

@Injectable()
export class UdemyCourseProviderService {
  fetchProducts(): ExternalProductDto[] {
    // generate random course data
    return Array.from({ length: RandomUtil.getRandomInt(2, 6) }).map(
      (_, idx) => {
        const course = {
          courseId: RandomUtil.getRandomString(8),
          title: `Course ${idx + 1}`,
          instructor: `Instructor ${RandomUtil.getRandomString(5)}`,
          overview: RandomUtil.getRandomString(35),
          price: RandomUtil.getRandomInt(10, 200),
          currency: 'USD',
          available: Math.random() > 0.3,
          last_updated: new Date(
            Date.now() - RandomUtil.getRandomInt(0, 10000000),
          ),
        };

        // convert to dto
        const dto: ExternalProductDto = {
          name: course.title,
          description: `${course.overview} (by ${course.instructor})`,
          price: course.price,
          currency: course.currency,
          availability: course.available,
          lastUpdated: course.last_updated,
          provider: 'udemy',
          externalId: course.courseId,
        };
        return dto;
      },
    );
  }
}
