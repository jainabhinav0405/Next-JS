import { Injectable, NestMiddleware } from "@nestjs/common";
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware{
    use(req:Request,res:Response,next:NextFunction){
        console.log(`A ${req.method} request is made from ${req.path}` )
        next()
    }
}