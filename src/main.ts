import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AuthenticationMiddleware } from './middleware/authentication.middleware';
import { AuthGuard } from './guards/auth.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // app.use(new AuthenticationMiddleware())

  // Not optimum for Dependecy Injection
  // app.useGlobalGuards(new AuthGuard())
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
