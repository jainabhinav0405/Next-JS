import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {IS_PUBLIC_KEY} from "../decorators/public.decorator"
import { Reflector } from '@nestjs/core';
import { firstValueFrom } from 'rxjs';


@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // check if route is public
    const isPublic = this.reflector.getAllAndOverride<boolean>(
      IS_PUBLIC_KEY,
      [context.getHandler(), context.getClass()],
    );
    
    if (isPublic) {
      return true;
    }
    const result = await super.canActivate(context);
    if (typeof result === 'boolean') {
      return result;
    }
    return firstValueFrom(result); // waits unitil observalble resolves
  }
}
