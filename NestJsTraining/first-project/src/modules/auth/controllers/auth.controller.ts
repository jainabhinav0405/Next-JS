import { Controller, Get, Post } from "@nestjs/common";
import { AuthService } from "../services/auth.services";

@Controller('auth')
export class AuthController{
    constructor(private authService:AuthService){}

    @Post()
    login():string{
        return this.authService.login();
    }
}