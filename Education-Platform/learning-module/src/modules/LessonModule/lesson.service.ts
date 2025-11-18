import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { LessonRepository } from './lesson.repository';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { ERROR_MESSAGE,RESPONSE_MESSAGE } from 'src/common/constants/app.constants';
import { Lesson } from 'src/models/lesson.model';
import { CourseService } from '../CourseModule/course.service';

@Injectable()
export class LessonService {
  constructor(private readonly lessonRepo: LessonRepository,private readonly courseService:CourseService) {}

  async createLesson(courseId: string, dto: CreateLessonDto, instructorId: string) {
    try {
      const created = await this.lessonRepo.createLesson(courseId, dto, instructorId);
      
      return {
        message: RESPONSE_MESSAGE.RESOURCE_CREATED,
        data: created,
      };
    } catch (error) {
      throw new HttpException(ERROR_MESSAGE.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }
  }

  async getAllLessons(courseId: string) {
    try {
      const course= this.courseService.getCourseById(courseId);
      if(!course){
        throw new HttpException(ERROR_MESSAGE.RESOURCE_NOT_FOUND,HttpStatus.NOT_FOUND)
      }
      const lessons = await this.lessonRepo.findLessonsByCourse(courseId);
      return {
        message: RESPONSE_MESSAGE.FETCH_SUCCESS,
        data: lessons,
      };
    } catch (error) {
      throw new HttpException(ERROR_MESSAGE.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }
  }

  async markLessonAsCompleted(userId: string, courseId:string, lessonId: string): Promise<string> {
  try {
    console.log("marking lesson");
    await this.lessonRepo.markLessonAsCompleted(userId,courseId,lessonId);
    return RESPONSE_MESSAGE.LESSON_MARKED_COMPLETED;
  } catch (error) {
    throw new HttpException(
      error.message,
      error.status,
    );
    }
  }

  async getLesssonDetailsById(lessonId:string,courseId:string):Promise<Lesson>{
    const lesson=await this.lessonRepo.findById(lessonId,courseId);
    if(lesson.courseId!==courseId){
      throw new HttpException(ERROR_MESSAGE.RESOURCE_NOT_FOUND,HttpStatus.NOT_FOUND)
    }
    return lesson;
  }

}
