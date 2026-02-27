import { Module } from '@nestjs/common';
import { AmazonEbookProviderService } from './product/amazon-ebook-provider.service';
import { SteamSoftwareProviderService } from './product/steam-software-provider.service';
import { UdemyCourseProviderService } from './product/udemy-course-provider.service';

const providers = [
  AmazonEbookProviderService,
  SteamSoftwareProviderService,
  UdemyCourseProviderService,
];
@Module({
  providers,
  exports: providers,
})
export class IntegrationModule {}
