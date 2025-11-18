import { Inject, Injectable } from "@nestjs/common";
import { AuthOptions } from "../interfaces/auth-options.interface";

@Injectable()
export class AuthService{
    constructor(@Inject('AUTH_OPTIONS') private options:AuthOptions){}

    login(){
        console.log("User Login");
        return this.options.JWTSecret
    }
}