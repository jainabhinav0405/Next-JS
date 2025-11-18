import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';
import { PaginationInterceptor } from './common/interceptors/pagination.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // strip any properties that do not have any valid decorators
    forbidNonWhitelisted: true, // throw error if any unknown data value come in
    transform: true, // transform 
    skipMissingProperties: false, // skip validation of null undefined values
    validationError: { target: false }, 
  }));
  app.useGlobalInterceptors(new PaginationInterceptor())
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
