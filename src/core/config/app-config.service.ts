import { Injectable } from '@nestjs/common';
import { ConfigService, ConfigType } from '@nestjs/config';
import appConfig from './app.config';
import dbConfig from './db.config';

@Injectable()
export class AppConfigService {
  constructor(private readonly configService: ConfigService) {}

  get app(): ConfigType<typeof appConfig> {
    return this.configService.get<ConfigType<typeof appConfig>>('app')!;
  }

  get db(): ConfigType<typeof dbConfig> {
    return this.configService.get<ConfigType<typeof dbConfig>>('db')!;
  }
}
