
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';

import { Course } from 'src/models/course.model';
import { User } from 'src/models/user.model';

import { CourseController } from './course.controller';
import { CourseService } from './course.service';
import { CourseRepository } from './course.repository';
import { EnrollmentModule } from '../EnrollmentModule/enrollment.module';

@Module({
  imports: [SequelizeModule.forFeature([Course, User]),EnrollmentModule],
  controllers: [CourseController],
  providers: [CourseService, CourseRepository],
  exports: [CourseService,CourseRepository,EnrollmentModule],
})
export class CourseModule {}
