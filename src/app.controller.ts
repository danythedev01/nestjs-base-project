import { Body, Controller, Get, Post, UnauthorizedException, UseFilters, UseGuards, UseInterceptors } from '@nestjs/common';
import { AppService } from './app.service';
import { AuthGuard } from './guards/auth.guard';
import { ControllerGuard } from './guards/controller.guard';
import { LoggingInterceptor } from './interceptors/logging.interceptor';
import { FreezePipe } from './pipes/freeze.pipe';
import { HttpExceptionFilter } from './filters/http-exception.filter';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  // Use this for controller level
  // If you want to apply this Guard globally, use it as providers in app.module.ts
  @UseGuards(ControllerGuard)
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("/global")
  // Use as below for controller scope
  // @UseInterceptors(LoggingInterceptor)
  getGlobalHello(): string {
    return this.appService.getHello();
  }

  // In this example, the endpoint is intented to fail just to demo how the FreezePipe pipe works
  @Post()
  examplePost(@Body(new FreezePipe()) body: any) {
    body.test = "Something"
  }

  @Post("/filters/errors")
  @UseFilters(HttpExceptionFilter)
  exampleFilter(@Body(new FreezePipe()) body: any) {
    throw new UnauthorizedException("Try again later")
  }
}
