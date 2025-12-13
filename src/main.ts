import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { HttpExceptionFilter } from './common/exceptions/http-exception.filter';
import cookieParser from 'cookie-parser';
import { JWT_COOKIE_KEY } from './auth/strategies/jwt.strategy';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Project API')
    .setDescription('Authentication and User Management API')
    .setVersion('1.0')
    .addCookieAuth(JWT_COOKIE_KEY)
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const configService = app.get(ConfigService);
  app.useGlobalFilters(app.get(HttpExceptionFilter));
  app.use(cookieParser());
  app.enableCors({
    origin: configService.get<string>('frontendUrl'),
    credentials: true,
  })

  const port = configService.get<number>('port', 3000);
  console.log(`Starting server on port ${port}`);
  console.log(`Swagger docs available at: http://localhost:${port}/api/docs`);
  await app.listen(port);
}
bootstrap();

