import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule } from '@nestjs/config';

// Models
import { User } from './models/user.model';
import { Course } from './models/course.model';
import { Lesson } from './models/lesson.model';
import { Enrollment } from './models/enrollment.model';
import { Feedback } from './models/feedback.model';
import { LessonCompletion } from './models/lessonCompletion.model';


// // Modules
import { AuthModule } from './modules/AuthModule/auth.module';
import { RolesGuard } from './common/guards/roles.guard';
import { UserModule } from './modules/UserModule/user.module';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { CourseModule } from './modules/CourseModule/course.module'
import { LessonModule } from './modules/LessonModule/lesson.module';
import { EnrollmentModule } from './modules/EnrollmentModule/enrollment.module';
import { FeedbackModule } from './modules/FeedbackModule/feedback.module';
import { PaginationInterceptor } from './common/interceptors/pagination.interceptor';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      autoLoadModels: true,
      synchronize: true,
    }),

    AuthModule,
    UserModule,
    CourseModule,
    LessonModule,
    EnrollmentModule,
    FeedbackModule
  ],
  providers:[
    {provide:'APP_GUARD',useClass:JwtAuthGuard},
    {provide:'APP_GUARD',useClass:RolesGuard},
  ]
})
export class AppModule {}
