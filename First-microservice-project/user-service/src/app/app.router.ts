import { DynamicModule, Module } from '@nestjs/common';
import { RouterModule } from '@nestjs/core';
import { ArticleModule } from 'src/module/article/article.module';
import { UserModule } from 'src/module/user/user.module';

const dynamicModule = [
    {
        path: 'articles',
        module: ArticleModule,
    },
    {
        path: 'users',
        module: UserModule,
    }
    // all the modules that needs to be registered.
];

@Module({}) // app router modules is a dynamic module that helps to register other modules,
export class AppRouterModule {
    static register(): DynamicModule {
        return {
            module: AppRouterModule,
            imports: [
                ...dynamicModule.map((item) => item.module),
                RouterModule.register(dynamicModule),
            ],
        };
    }
}
