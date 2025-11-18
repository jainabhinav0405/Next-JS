import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Enrollment } from 'src/models/enrollment.model';
import { Lesson } from 'src/models/lesson.model';
import { LessonCompletion } from 'src/models/lessonCompletion.model';

@Injectable()
export class EnrollmentRepository {
  constructor(
    @InjectModel(Enrollment)
    private readonly enrollmentModel: typeof Enrollment, 
    @InjectModel(Lesson)
    private readonly lessonModel : typeof Lesson,
    @InjectModel(LessonCompletion)
    private readonly lessionCompletionModel : typeof LessonCompletion
  ) {}

  // create a new enrollment
  async create(data: { userId: string; courseId: string }) {
  
    const lessons = await this.lessonModel.findAll({
      where: { courseId: data.courseId },
    });

    const lessonCompletions = lessons.map((lesson) => ({
      userId:data.userId,
      lessonId: lesson.id,
      courseId:data.courseId,
      status: 'incomplete',
    }));

    await this.lessionCompletionModel.bulkCreate(lessonCompletions as any);

    return this.enrollmentModel.create(data as any);
  }

  // find an enrollment by user and course
  async findByUserAndCourse(userId: string, courseId: string) {
    return this.enrollmentModel.findOne({ where: { userId, courseId } });
  }

  // find all enrollments for a user
  async findByUser(userId: string,limit:number,offset:number) {
    return this.enrollmentModel.findAll({ limit,offset,where: { userId } });
  }

  // find all students enrolled in a course
  async findByCourse(courseId: string){
    return this.enrollmentModel.findAll({ where: { courseId } });
  }

  async latestEnrollment(userId:string){
    const enrolledCourses=await this.enrollmentModel.findAll({
      order:[['enrolledAt','DESC']],
      where:{userId}
    })
    if(enrolledCourses.length==0){
      return undefined;
    }
    return enrolledCourses[0];
  }
}
