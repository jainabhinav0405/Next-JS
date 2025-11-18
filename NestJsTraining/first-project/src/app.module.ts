import { Module } from '@nestjs/common';
import {ConfigModule} from '@nestjs/config';
import { TaskModule } from './modules/tasks/task.module';
import { AuthModule } from './modules/auth/auth.module';
import {SequelizeModule} from "@nestjs/sequelize"
import { Tasks } from './models/tasks.model';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Apoorv@10aaa',
      database: 'NestJsProject',
      models: [],
      autoLoadModels:true,
      synchronize:true
    }),
    ConfigModule.forRoot({
      isGlobal:true
    }),
    TaskModule,
    AuthModule.register({
      JWTSecret:"Apoorv10aa",
      expiresIn:"1h"
    }),
  ]
})
export class AppModule {}
