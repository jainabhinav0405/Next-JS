import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Lesson } from 'src/models/lesson.model';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { Course } from 'src/models/course.model';
import { ERROR_MESSAGE } from 'src/common/constants/app.constants';
import {Enrollment} from  'src/models/enrollment.model'
import { LessonCompletion } from 'src/models/lessonCompletion.model';
import { log } from 'util';

@Injectable()
export class LessonRepository {
  constructor(
    @InjectModel(Lesson) private readonly lessonModel: typeof Lesson,
    @InjectModel(Course) private readonly courseModel: typeof Course,
    @InjectModel(Enrollment) private readonly enrollmentModel: typeof Enrollment,
    @InjectModel(LessonCompletion) private readonly lessonCompletionModel : typeof LessonCompletion
  ) {}

  async createLesson(courseId: string, dto: CreateLessonDto, instructorId: string):Promise<Lesson> {
    const course = await this.courseModel.findOne({ where: { id: courseId, instructorId } });
    if (!course) throw new Error('Unauthorized or course not found');
    const lessons=course.totalLessons+1;
    await this.courseModel.update({totalLessons:lessons},{ where: { id: courseId, instructorId } })
    return await this.lessonModel.create({ ...dto, courseId } as any);
  }

  async findLessonsByCourse(courseId: string) {
    return this.lessonModel.findAll({ where: { courseId } });
  }

  async markLessonAsCompleted(userId: string, courseId:string, lessonId: string){
    console.log("marking 1");
    const lesson = await this.lessonModel.findByPk(lessonId);
    if (!lesson) {
      throw new HttpException(ERROR_MESSAGE.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }
    const enrollment = await this.enrollmentModel.findOne({
      where: { userId, courseId },
    });
    if (!enrollment) {
      throw new HttpException(ERROR_MESSAGE.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }
    console.log("marking 2");
    await this.lessonCompletionModel.update({status:"complete"},{
      where: { lessonId },
    });
    const completedCount = await this.lessonCompletionModel.count({
      where: { userId, courseId, status: 'complete' },
    });
    console.log("marking 3");
    const course = await this.courseModel.findByPk(courseId);
    if (!course || course.totalLessons === 0) {
      throw new HttpException(ERROR_MESSAGE.BAD_REQUEST, HttpStatus.BAD_REQUEST);
    }
    const progressPercent = (completedCount / course.totalLessons) * 100;
    console.log("marking 4");
    enrollment.progress = progressPercent;
    await enrollment.save();

  }

  async findById(id:string,courseId:string):Promise<Lesson>{
    try{
      const lesson=await this.lessonModel.findByPk(id);
      if(!lesson){
        throw new HttpException(ERROR_MESSAGE.RESOURCE_NOT_FOUND,HttpStatus.NOT_FOUND);
      }
      if(lesson.courseId!==courseId){
        throw new HttpException(ERROR_MESSAGE.RESOURCE_NOT_FOUND,HttpStatus.NOT_FOUND);
      }
      return lesson;
    }catch(err){
      throw new HttpException(ERROR_MESSAGE.RESOURCE_NOT_FOUND,HttpStatus.NOT_FOUND);
    }
  }
}
