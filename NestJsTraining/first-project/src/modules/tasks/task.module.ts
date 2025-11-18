import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { TaskController } from './controllers/task.controller';
import { TaskService} from './services/task.service';
import { LoggerService } from './services/logger.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Tasks } from 'src/models/tasks.model';
import { LoggerMiddleware } from './middlewares/logger.middleware';


@Module({
  imports: [SequelizeModule.forFeature([Tasks])],
  controllers: [TaskController],
  providers: [
    {
      provide:"LOGGER_SERVICE",
      useClass:LoggerService
    },
    TaskService
  ],
})
export class TaskModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
      consumer
        .apply(LoggerMiddleware)
        .forRoutes(TaskController)
  }
}