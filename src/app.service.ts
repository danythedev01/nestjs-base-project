import { Injectable, Logger } from '@nestjs/common';
import { RequestService } from './request.services';

@Injectable()
export class AppService {

  private readonly logger = new Logger(AppService.name)
  
  constructor(private readonly requestService: RequestService){

  }
  getHello(): string {
    const userId = this.requestService.getUserId();
    this.logger.log("getHello userId: ", userId);
    return 'Hello World!';
  }

  getGlobalHello(): string {
    const userId = this.requestService.getUserId();
    this.logger.log("getHello userId: ", userId);
    return 'Global Hello World!';
  }
}
