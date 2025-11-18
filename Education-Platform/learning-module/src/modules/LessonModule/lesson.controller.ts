import { Controller, Post, Get, Param, Body, UseGuards } from '@nestjs/common';
import { LessonService } from './lesson.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorators';
import { UserRole } from 'src/common/constants/user.constants';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { User } from 'src/models/user.model';
import { BASE_URL } from 'src/common/constants/app.constants';

@Controller(`${BASE_URL}courses/:courseId/lessons`)
@UseGuards(JwtAuthGuard, RolesGuard)
export class LessonController {
  constructor(private readonly lessonService: LessonService) {}

  @Post()
  @Roles(UserRole.INSTRUCTOR)
  async createLesson(
    @Param('courseId') courseId: string,
    @Body() createLessonDto: CreateLessonDto,
    @GetUser() user: User
  ) {
    const instructorId=user.id
    return this.lessonService.createLesson(courseId, createLessonDto, instructorId);
  }

  @Get()
  async getAllLessons(@Param('courseId') courseId: string) {
    return this.lessonService.getAllLessons(courseId);
  }

  @Post(':lessonId/complete')
  @Roles(UserRole.STUDENT)
  async completeLesson(
    @Param('courseId') courseId: string,
    @Param('lessonId') lessonId: string,
    @GetUser() user: User,
  ) {
    return this.lessonService.markLessonAsCompleted(user.id, courseId, lessonId);
  }

  @Get(':lessonId')
  async getLessonById(
    @Param('courseId') courseId: string,
    @Param('lessonId') lessonId: string,
  ) {
    return this.lessonService.getLesssonDetailsById(lessonId,courseId);
  }

}
