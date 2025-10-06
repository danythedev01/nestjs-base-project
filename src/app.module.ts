import { MiddlewareConsumer, Module, NestModule, RequestMethod, Scope } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthenticationMiddleware } from './middleware/authentication.middleware';
import { RequestService } from './request.services';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { AuthGuard } from './guards/auth.guard';
import { LoggingInterceptor } from './interceptors/logging.interceptor';
// import { FreezePipe } from './pipes/freeze.pipe';
// import { HttpExceptionFilter } from './filters/http-exception.filter';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, RequestService, {
    provide: APP_GUARD,
    useClass: AuthGuard
    }, {
      provide: APP_INTERCEPTOR,
      scope: Scope.REQUEST,
      useClass: LoggingInterceptor,
    }, 
    // {
    //   provide: APP_PIPE,
    //   useClass: FreezePipe,
    // }
    // {
    //   provide: APP_FILTER,
    //   useClass: HttpExceptionFilter
    // }
],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
    .apply(AuthenticationMiddleware)
    // .forRoutes({ path: "/path", method: RequestMethod.GET})
    .forRoutes("*")
  }
}
