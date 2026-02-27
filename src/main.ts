// eslint-disable-next-line @typescript-eslint/no-require-imports,@typescript-eslint/no-unsafe-call,@typescript-eslint/no-unsafe-member-access
require('dotenv').config();
import { INestApplication } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { AppConfigService } from './core/config/app-config.service';
import { validatorPipe } from './core/http/validation/validator.pipe';
import { AppLogger } from './core/shared/logger/app.logger';

function setupSwagger(app: INestApplication): void {
  try {
    const config = new DocumentBuilder()
      .setTitle('Products Aggregator API')
      .setDescription('API documentation for Products Aggregator')
      .setVersion('1.0')
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);
  } catch (error) {
    AppLogger.error('Failed to setup Swagger', error);
  }
}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(validatorPipe);

  setupSwagger(app);

  const { port } = app.get(AppConfigService).app;
  await app.listen(port);
  AppLogger.log(`App is running on port ${port}`);
}

bootstrap().catch((error) => {
  AppLogger.error('Error starting app', error);
});
