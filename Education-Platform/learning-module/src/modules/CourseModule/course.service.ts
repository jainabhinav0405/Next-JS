
import { Injectable,HttpException, HttpStatus } from '@nestjs/common';
import { CourseRepository } from './course.repository';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Course } from 'src/models/course.model';
import { ERROR_MESSAGE, RESPONSE_MESSAGE} from 'src/common/constants/app.constants';
import { EnrollmentRepository } from '../EnrollmentModule/enrollment.repository';
import { GetCoursesDto } from './dto/get-courses.dto';
import { makeSortClause } from './utils/sort-clause.util';
import { makeWhereClause } from './utils/where-clause.util';

@Injectable()
export class CourseService {
  constructor(private readonly courseRepository: CourseRepository,
    private readonly enrollmentRepo: EnrollmentRepository
  ) {}

  async createCourse(dto: CreateCourseDto, instructorId: string): Promise<{ message: string; data: Course }> {
    try {
      const course = await this.courseRepository.createCourse(dto, instructorId);
      return { message: RESPONSE_MESSAGE.COURSE_CREATED, data: course };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async getAllCourses(query:GetCoursesDto,pagination:any): Promise<Course[]> {
    
    const limit=Number(pagination.limit);
    const offset=Number(pagination.offset);

    const sortClause=makeSortClause(query.sort);
    console.log("sort clause",sortClause);
    
    const whereClause=makeWhereClause(query);
    console.log("where clause",whereClause)

    return this.courseRepository.findAll(limit,offset,sortClause,whereClause);
  }

  async getCourseById(id: string): Promise<Course> {
     console.log("finding course in services");
    const course = await this.courseRepository.findById(id);
    if (!course) {
      throw new HttpException(ERROR_MESSAGE.RESOURCE_NOT_FOUND, HttpStatus.NOT_FOUND);
    }
    return course;
  }

  async updateCourse(courseId: string,instructorId:string, dto: UpdateCourseDto): Promise<string> {
    try {
      // check if course exists
      const course=await this.courseRepository.findById(courseId);
      if(!course){
        throw new HttpException(ERROR_MESSAGE.RESOURCE_NOT_FOUND,HttpStatus.NOT_FOUND);
      }
      // check if instructor is same who created the course
      if(course.instructorId!==instructorId){
        throw new HttpException(ERROR_MESSAGE.NOT_ALLOWED,HttpStatus.BAD_REQUEST);
      }
      await this.courseRepository.updateCourse(courseId, dto);
      return RESPONSE_MESSAGE.COURSE_UPDATED;
    }catch(err){
      if(err instanceof HttpException){
        throw err;
      }else{
        throw new HttpException(err.message,HttpStatus.INTERNAL_SERVER_ERROR);
      }
    }
  }

  async deleteCourse(courseId: string,instructorId:String): Promise<string> {
    // check if course exists
    const course=await this.courseRepository.findById(courseId);
    if(!course){
      throw new HttpException(ERROR_MESSAGE.RESOURCE_NOT_FOUND,HttpStatus.NOT_FOUND);
    }
    // check if instructor is same who created the course
    if(course.instructorId!==instructorId){
      throw new HttpException(ERROR_MESSAGE.NOT_ALLOWED,HttpStatus.BAD_REQUEST);
    }
    // check if a user is enrolled in the course
    const studentEnrolled=await this.enrollmentRepo.findByCourse(courseId);
    if(studentEnrolled.length!=0){
      throw new HttpException(ERROR_MESSAGE.NOT_ALLOWED,HttpStatus.BAD_REQUEST)
    }
    // all conditions checked
    await this.courseRepository.deleteCourse(courseId);
    return RESPONSE_MESSAGE.COURSE_DELETED;
  }

  async getCourseDetailsWithProgress(courseId: string, userId: string) {
    const course = await this.courseRepository.findById(courseId);
    if (!course) {
      throw new HttpException(ERROR_MESSAGE.RESOURCE_NOT_FOUND,HttpStatus.NOT_FOUND);
    }

    const enrollment = await this.enrollmentRepo.findByUserAndCourse(userId, courseId);
    if (!enrollment) {
      throw new HttpException(ERROR_MESSAGE.BAD_REQUEST,HttpStatus.BAD_REQUEST);
    }
    return {
      message: RESPONSE_MESSAGE.FETCH_SUCCESS,
      data: {
        course,
        progress: enrollment.progress,
      },
    };
  }
}
