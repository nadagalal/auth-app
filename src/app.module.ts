import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { appConfig, AppConfigSchema } from './config/app-config'
import { MongooseModule } from '@nestjs/mongoose';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { RequestResponseInterceptor } from './common/interceptors/request-response-interceptor';
import { LoggingModule } from './logging/logging.module';
import { HttpExceptionFilter } from './common/exceptions/http-exception.filter';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true,validationSchema: AppConfigSchema, load: [appConfig] }),
    UsersModule, 
    AuthModule, 
    LoggingModule,
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('mongoUri'),
      }),
    }),
  ],
  controllers: [],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: RequestResponseInterceptor,
    },
    HttpExceptionFilter
    ],  
})
export class AppModule {}
