import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { EnrollmentController } from './enrollment.controller';
import { EnrollmentService } from './enrollment.service';
import { EnrollmentRepository } from './enrollment.repository';
import { Enrollment } from 'src/models/enrollment.model';
import { CourseModule } from '../CourseModule/course.module';
import { LessonModule } from '../LessonModule/lesson.module';
import { Lesson } from 'src/models/lesson.model';
import { LessonCompletion } from 'src/models/lessonCompletion.model';

@Module({
  imports: [SequelizeModule.forFeature([Enrollment,Lesson,LessonCompletion])],
  controllers: [EnrollmentController],
  providers: [EnrollmentService, EnrollmentRepository],
  exports:[EnrollmentRepository,EnrollmentService]
})
export class EnrollmentModule {}
