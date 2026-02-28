import { Module } from '@nestjs/common';
import { ProviderSchedulerService } from './provider-scheduler.service';
import { AmazonEbookProviderService } from './product/service/amazon-ebook-provider.service';
import { SteamSoftwareProviderService } from './product/service/steam-software-provider.service';
import { UdemyCourseProviderService } from './product/service/udemy-course-provider.service';

@Module({
  providers: [
    AmazonEbookProviderService,
    SteamSoftwareProviderService,
    UdemyCourseProviderService,
    ProviderSchedulerService,
  ],
  exports: [
    AmazonEbookProviderService,
    SteamSoftwareProviderService,
    UdemyCourseProviderService,
    ProviderSchedulerService,
  ],
})
export class IntegrationModule {}
