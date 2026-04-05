import { Module } from '@nestjs/common';
import { HttpModule } from './infrastructure/http/http.module';
import { envSchema } from './env';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './infrastructure/database/database.module';
@Module({
  imports: [
    HttpModule,
    DatabaseModule,
    ConfigModule.forRoot({
    validate: env => envSchema.parse(env),
    isGlobal: true,
  })
],
})
export class AppModule {}
