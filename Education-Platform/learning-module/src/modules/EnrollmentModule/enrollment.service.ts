import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { EnrollmentRepository } from './enrollment.repository';
import { EnrollDto } from './dto/enroll.dto';
import { CourseRepository } from '../CourseModule/course.repository';
import { ERROR_MESSAGE } from 'src/common/constants/app.constants';
import { Categories } from 'src/common/constants/course.constants';
import { Course } from 'src/models/course.model';
import { Enrollment } from 'src/models/enrollment.model';

@Injectable()
export class EnrollmentService {
  constructor(
    private readonly enrollmentRepository: EnrollmentRepository,
  ) {}

  // Enroll in a course
  async enrollInCourse(enrollDto: EnrollDto, userId: string) {
    const existingEnrollment = await this.enrollmentRepository.findByUserAndCourse(userId, enrollDto.courseId);
    if (existingEnrollment) {
      throw new ForbiddenException(ERROR_MESSAGE.BAD_REQUEST);
    }

    return this.enrollmentRepository.create({
      userId,
      courseId: enrollDto.courseId
    });
    
  }

  // Get all enrollments for a user (student)
  async getEnrollmentsByUser(userId: string,pagination:any) {
    return this.enrollmentRepository.findByUser(userId,pagination.limit,pagination.offset);
  }

  // Get all students enrolled in a course (for admins or instructors)
  async getStudentsInCourse(courseId: string) {
    return this.enrollmentRepository.findByCourse(courseId);
  }

  async isUserEnrolledInCourse(userId:string,courseId:string):Promise<boolean>{
    const enrollment=await this.enrollmentRepository.findByUserAndCourse(userId,courseId);
    if(!enrollment){
      return false;
    }
    return true
  }

  async latestEnrollement(userId:string):Promise<Enrollment | undefined>{
    return await this.enrollmentRepository.latestEnrollment(userId);
  }

}
