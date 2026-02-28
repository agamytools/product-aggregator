import { Injectable } from '@nestjs/common';
import { ExternalProductDto } from '../dto/external-product.dto';
import { RandomUtil } from '../../../util/random.util';

@Injectable()
export class UdemyCourseProviderService {
  private static readonly COURSE_IDS = [
    'UDEMY-COURSE-001',
    'UDEMY-COURSE-002',
    'UDEMY-COURSE-003',
    'UDEMY-COURSE-004',
    'UDEMY-COURSE-005',
    'UDEMY-COURSE-006',
    'UDEMY-COURSE-007',
    'UDEMY-COURSE-008',
    'UDEMY-COURSE-009',
    'UDEMY-COURSE-010',
  ];

  fetchProducts(): ExternalProductDto[] {
    // generate random course data
    return Array.from({ length: RandomUtil.getRandomInt(2, 6) }).map(
      (_, idx) => {
        const courseId =
          UdemyCourseProviderService.COURSE_IDS[
            RandomUtil.getRandomInt(
              0,
              UdemyCourseProviderService.COURSE_IDS.length - 1,
            )
          ];
        const course = {
          courseId,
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
          externalId: courseId,
        };
        return dto;
      },
    );
  }
}
