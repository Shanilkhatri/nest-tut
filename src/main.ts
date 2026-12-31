import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // helps ignore properties which are not requested based on the DTO defined
    forbidNonWhitelisted: true, // gives proper error for properties that are not required but user still sends it.
    transform: true // transforms data type based on dto defined type query params are always string but if property is defined under dto as number it transforms automatically to number
  }))
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
