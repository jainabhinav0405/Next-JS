import { Controller, Post, Get, Body, Param, Put, Delete, Patch, Req, Query, ValidationPipe} from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Roles } from 'src/common/decorators/roles.decorators';
import { UserRole } from 'src/common/constants/user.constants';
import { BASE_URL } from 'src/common/constants/app.constants';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { User } from 'src/models/user.model';
import {GetCoursesDto} from  './dto/get-courses.dto'

@Controller(`${BASE_URL}courses`)
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Post()
  @Roles(UserRole.INSTRUCTOR)
  createCourse(@GetUser()  user:User,@Body() createCourseDto: CreateCourseDto) {
    console.log("creating course");
    return this.courseService.createCourse(createCourseDto,user.id);
  }

  @Get()
  getAllCourses(@Query() query:GetCoursesDto,@Req() req:any) {
    console.log(req.pagination);
    return this.courseService.getAllCourses(query,req.pagination);
  }

  @Get(':courseId')
  getCourseById(@Param('courseId') id: string) {
    console.log("finding course in controller");
    return this.courseService.getCourseById(id);
  }

  @Patch(':courseId')
  @Roles(UserRole.INSTRUCTOR)
  updateCourse(
    @Param('courseId') id: string,
    @Body() updateCourseDto: UpdateCourseDto,
    @GetUser() user:User
  ) {
    console.log("update course");
    return this.courseService.updateCourse(id, user.id, updateCourseDto);
  }

  @Delete(':courseId')
  @Roles(UserRole.INSTRUCTOR)
  deleteCourse(@Param('courseId') id: string,@GetUser() user:User) {
    return this.courseService.deleteCourse(id,user.id);
  }

  @Get(':courseId/user')
  @Roles(UserRole.STUDENT)
  async getCourseDetailsForUser(
    @Param('courseId') courseId: string,
    @GetUser() user: User,
  ) {
    return this.courseService.getCourseDetailsWithProgress(courseId, user.id);
  }
}
