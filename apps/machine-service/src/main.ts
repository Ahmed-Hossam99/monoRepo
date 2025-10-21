import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { ServicePorts } from '@vm-platform/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );
  
  app.enableCors();
  
  const port = process.env.PORT || ServicePorts.MACHINE_SERVICE;
  await app.listen(port);
  
  console.log(`Machine service is running on port ${port}`);
}

bootstrap();
