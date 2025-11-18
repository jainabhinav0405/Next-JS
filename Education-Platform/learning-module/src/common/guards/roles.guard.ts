// src/common/guards/roles.guard.ts
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorators';
import { UserRole } from '../constants/user.constants';
import { ERROR_MESSAGE } from '../constants/app.constants';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {    
    // get roles required from metadata
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()], // checks roles inside entire class then inside any specify hadnler route .ie. why called all and override
    );
    if (!requiredRoles) {
      return true; // no roles required
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;
    
    console.log("user role",user.role);
    

    if (!user) {
      throw new NotFoundException(ERROR_MESSAGE.USER_NOT_FOUND);
    }

    if (!requiredRoles.includes(user.role)) {
      throw new ForbiddenException(ERROR_MESSAGE.UNAUTHORIZED);
    }

    const paramId = request.params?.userId;
    console.log("userId", paramId);
    
    if ( paramId && paramId !== user.id) {
      throw new ForbiddenException(ERROR_MESSAGE.UNAUTHORIZED);
    }

    return true;
  }
}
