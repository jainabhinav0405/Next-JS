import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { FeedbackRepository } from './feedback.repository';
import { CreateFeedbackDto } from './dto/create-feedback.dto';
import { EnrollmentService } from '../EnrollmentModule/enrollment.service';
import { ERROR_MESSAGE } from 'src/common/constants/app.constants';

@Injectable()
export class FeedbackService {
  constructor(private readonly feedbackRepo: FeedbackRepository,private readonly enrollmentServive: EnrollmentService) {}

  async createFeedback(dto: CreateFeedbackDto, userId: string, courseId: string) {
    try {
        // check if user is enrolled in that course.
        const enrolled=this.enrollmentServive.isUserEnrolledInCourse(userId,courseId);
        if(!enrolled){
            throw new HttpException(ERROR_MESSAGE.BAD_REQUEST,HttpStatus.BAD_REQUEST);
        }
      return await this.feedbackRepo.createFeedback(dto, userId, courseId);
    } catch (error) {
      throw new HttpException(
        error.message,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getFeedbacks(courseId: string,pagination:any) {
    try {
      return await this.feedbackRepo.getFeedbacks(courseId,pagination.limit,pagination.offset);
    } catch (error) {
      throw new HttpException(
        error.message,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
