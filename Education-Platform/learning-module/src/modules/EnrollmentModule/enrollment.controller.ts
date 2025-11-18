import { Controller, Post, Get, Body, Param, Delete, Request, Query, Req } from '@nestjs/common';
import { EnrollmentService } from './enrollment.service';
import { EnrollDto } from './dto/enroll.dto';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { User } from 'src/models/user.model';
import { BASE_URL } from 'src/common/constants/app.constants';
import { Roles } from 'src/common/decorators/roles.decorators';
import { UserRole } from 'src/common/constants/user.constants';

@Controller(`${BASE_URL}enrollments`)
export class EnrollmentController {
  constructor(private readonly enrollmentService: EnrollmentService) {}

  // enroll in a course
  @Post()
  @Roles(UserRole.STUDENT)
  async enroll(@Body() enrollDto: EnrollDto,@GetUser() user:User) {
    return this.enrollmentService.enrollInCourse(enrollDto, user.id);
  }

  // get all enrollments for a student
  @Get('user')
  @Roles(UserRole.STUDENT)
  async getUserEnrollments(@GetUser() user:User,@Req() req:any) {
    return this.enrollmentService.getEnrollmentsByUser(user.id,req.pagination);
  }

  // get all students enrolled in a specific course (only for admins/instructors)
  @Get('course/:courseId')
  @Roles(UserRole.ADMIN,UserRole.INSTRUCTOR)
  async getStudentsInCourse(@Param('courseId') courseId: string) {
    return this.enrollmentService.getStudentsInCourse(courseId);
  }

}
