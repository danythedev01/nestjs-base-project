import { CanActivate, ExecutionContext, Injectable, Logger } from "@nestjs/common";
import { Observable } from "rxjs";

@Injectable()
export class ControllerGuard implements CanActivate {

    private readonly logger = new Logger(ControllerGuard.name)

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        this.logger.log('Guard: ' + ControllerGuard.name )
        const request = context.switchToHttp().getRequest();
        // return false; // Returns 403
        return true;
    }
}