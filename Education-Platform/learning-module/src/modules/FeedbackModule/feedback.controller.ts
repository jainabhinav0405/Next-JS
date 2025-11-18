import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';
import { FeedbackService } from './feedback.service';
import { CreateFeedbackDto } from './dto/create-feedback.dto';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { User } from 'src/models/user.model';
import { BASE_URL } from 'src/common/constants/app.constants';
import { Roles } from 'src/common/decorators/roles.decorators';
import { UserRole } from 'src/common/constants/user.constants';

@Controller(`${BASE_URL}feedback`)
export class FeedbackController {
  constructor(private readonly feedbackService: FeedbackService) {}

  @Post(':courseId')
  @Roles(UserRole.STUDENT)
  async createFeedback(
    @Param('courseId') courseId: string,
    @Body() dto: CreateFeedbackDto,
    @GetUser() user: User,
  ) {
    console.log("create feedback");
    
    return this.feedbackService.createFeedback(dto, user.id, courseId);
  }

  @Get(':courseId')
  async getFeedbacks(@Param('courseId') courseId: string,@Req() req:any) {
    console.log("req pagination",req.pagination);
    return this.feedbackService.getFeedbacks(courseId,req.pagination);
  }
}
