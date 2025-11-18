import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { UpdateUserDto } from './dto/update-user.dto';
import { ERROR_MESSAGE } from 'src/common/constants/app.constants';
import { RESPONSE_MESSAGE } from 'src/common/constants/app.constants';
import { GetCoursesDto } from '../CourseModule/dto/get-courses.dto';
import { EnrollmentService } from '../EnrollmentModule/enrollment.service';
import { CourseService } from '../CourseModule/course.service';
import { Course } from 'src/models/course.model';
import { User } from 'src/models/user.model';
import { ExceptionsHandler } from '@nestjs/core/exceptions/exceptions-handler';

@Injectable()
export class UserService {
  constructor(private readonly userRepo: UserRepository,
    private readonly enrollmentService:EnrollmentService,
    private readonly courseService: CourseService
  ) {}

  async findById(id: string):Promise<any> {
    try {
      console.log("finding user in service");
      const user = await this.userRepo.findById(id);
      if (!user) {
        throw new HttpException(ERROR_MESSAGE.USER_NOT_FOUND, HttpStatus.NOT_FOUND);
      }
      return user;
    } catch (err) {
      throw new HttpException(
        err.message,
        err.status
      );
    }
  }

  async getAllUsers() {
    try {
      const users = await this.userRepo.findAll();
      return users;
    } catch (err) {
      throw new HttpException(
        err.message || ERROR_MESSAGE.INTERNAL_ERROR,
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(id: string, dto: UpdateUserDto) {
    try {
      const updated = await this.userRepo.updateById(id, dto);
      if (!updated) {
        throw new HttpException(ERROR_MESSAGE.USER_NOT_FOUND, HttpStatus.NOT_FOUND);
      }
      return { message: RESPONSE_MESSAGE.RESOURCE_UPDATED};
    } catch (err) {
      throw new HttpException(
        err.message || ERROR_MESSAGE.INTERNAL_ERROR,
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async remove(id: string) {
    try {
      const deleted = await this.userRepo.deleteById(id);
      if (deleted === 0) {
        throw new HttpException(ERROR_MESSAGE.USER_NOT_FOUND, HttpStatus.NOT_FOUND);
      }
      return { message: RESPONSE_MESSAGE.RESOURCE_DELETED };
    } catch (err) {
      throw new HttpException(
        err.message || ERROR_MESSAGE.INTERNAL_ERROR,
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getRecommendations(userId:string,pagination:any):Promise<Course[]>{
    try{
      const latestEnrollment=await this.enrollmentService.latestEnrollement(userId);
      const query:GetCoursesDto={}
      if(latestEnrollment){
        const course=await this.courseService.getCourseById(latestEnrollment.courseId);
        query.category=course.category;
      }
      return await this.courseService.getAllCourses(query,pagination) // from courses service
    }catch(err){
      throw new HttpException(err.message,err.status);
    }
  }

  async getMyCourses(instructorId:string,pagination:any):Promise<Course[]>{
    try{
      const query={
        instructorId
      }
      return await this.courseService.getAllCourses(query,pagination);
    }catch(err){
      throw new HttpException(err.message,err.status);
    }
  }
}
