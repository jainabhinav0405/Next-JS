
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Course } from 'src/models/course.model';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { ERROR_MESSAGE } from 'src/common/constants/app.constants';

@Injectable()
export class CourseRepository {
  constructor(
    @InjectModel(Course)
    private readonly courseModel: typeof Course,
  ) {}

  async createCourse(createCourseDto: CreateCourseDto, instructorId: string): Promise<Course> {
    return await this.courseModel.create({ ...createCourseDto, instructorId});
  }

  async findAll(limit:number,offset:number,sortClause:[string,string][],whereClause:Record<string,any>): Promise<Course[]> {
    console.log(limit,offset,sortClause,whereClause);
    
    return this.courseModel.findAll({
      limit,
      offset,
      order:sortClause,
      where:whereClause
    });
  }

  async findById(id: string): Promise<Course | null > {
    try{
      console.log("finding course in repo");
      return await this.courseModel.findByPk(id);
    }catch(err){
      throw new HttpException(ERROR_MESSAGE.RESOURCE_NOT_FOUND,HttpStatus.NOT_FOUND);
    }
  }

  async updateCourse(id: string, updateCourseDto: UpdateCourseDto): Promise<[number]> {
    return this.courseModel.update(updateCourseDto, {
      where: { id },
    });
  }

  async deleteCourse(id: string): Promise<number> {
    return this.courseModel.destroy({
      where: { id },
    });
  }
}
