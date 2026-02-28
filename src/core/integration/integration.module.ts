import { Module } from '@nestjs/common';
import { AmazonEbookProviderService } from './product/service/amazon-ebook-provider.service';
import { SteamSoftwareProviderService } from './product/service/steam-software-provider.service';
import { UdemyCourseProviderService } from './product/service/udemy-course-provider.service';

@Module({
  providers: [
    AmazonEbookProviderService,
    SteamSoftwareProviderService,
    UdemyCourseProviderService,
  ],
  exports: [
    AmazonEbookProviderService,
    SteamSoftwareProviderService,
    UdemyCourseProviderService,
  ],
})
export class IntegrationModule {}
