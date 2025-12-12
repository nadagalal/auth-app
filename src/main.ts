import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpExceptionFilter } from './common/exceptions/http-exception.filter';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const configService = app.get(ConfigService);
  app.useGlobalFilters(app.get(HttpExceptionFilter));
  app.use(cookieParser());
  app.enableCors({
    origin: configService.get<string>('frontendUrl'),
    credentials: true,
  })

  const port = configService.get<number>('port', 3000);
  console.log(`Starting server on port ${port}`);
  await app.listen(port);
}
bootstrap();

