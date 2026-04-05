import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import  { Env } from './env';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
  }))
  const configService : ConfigService<Env, true> = app.get(ConfigService);
  const port = configService.get('PORT', { infer: true })

  await app.listen(port);
}
bootstrap();
