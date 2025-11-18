import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Feedback } from 'src/models/feedback.model';
import { CreateFeedbackDto } from './dto/create-feedback.dto';
import { NumericType } from 'mongodb';

@Injectable()
export class FeedbackRepository {
  constructor(
    @InjectModel(Feedback)
    private readonly feedbackModel: typeof Feedback,
  ) {}

  async createFeedback(dto: CreateFeedbackDto, userId: string, courseId: string) {
    return await this.feedbackModel.create({
      ...dto,
      userId,
      courseId,
    });
  }

  async getFeedbacks(courseId: string,limit:number,offset:number) {
    return await this.feedbackModel.findAll({
      limit,
      offset,
      where: { courseId },
      order: [['createdAt', 'DESC']],
    });
  }
}
