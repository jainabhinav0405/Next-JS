import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { LessonController } from './lesson.controller';
import { LessonService } from './lesson.service';
import { Lesson } from 'src/models/lesson.model';
import { Course } from 'src/models/course.model';
import { LessonRepository } from './lesson.repository';
import { EnrollmentModule } from '../EnrollmentModule/enrollment.module';
import { Enrollment } from 'src/models/enrollment.model';
import { LessonCompletion } from 'src/models/lessonCompletion.model';
import { CourseModule } from '../CourseModule/course.module';

@Module({
  imports: [
    SequelizeModule.forFeature([Lesson, Course,Enrollment,LessonCompletion]),CourseModule],
  controllers: [LessonController], 
  providers: [LessonService,LessonRepository], 
  exports:[LessonRepository]
})
export class LessonModule {}
