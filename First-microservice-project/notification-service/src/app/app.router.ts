import { DynamicModule, Module } from '@nestjs/common';

@Module({}) // app router modules is a dynamic module that helps to register other modules,
export class AppRouterModule {
    static register(): DynamicModule {
        return {
            module: AppRouterModule,
        };
    }
}
