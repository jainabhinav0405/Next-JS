import { Module,DynamicModule } from "@nestjs/common";
import { AuthOptions } from "./interfaces/auth-options.interface";
import { AuthService } from "./services/auth.services";
import { AuthController } from "./controllers/auth.controller";


@Module({})
export class AuthModule{
    static register(options:AuthOptions):DynamicModule{
        return {
            module:AuthModule,
            providers:[
                AuthService,
                {
                    provide:'AUTH_OPTIONS', //token 
                    useValue:options
                }
            ],
            controllers:[AuthController]
        }
    }
}