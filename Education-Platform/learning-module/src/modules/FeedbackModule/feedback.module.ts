import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { FeedbackController } from './feedback.controller';
import { FeedbackService } from './feedback.service';
import { FeedbackRepository } from './feedback.repository';
import { Feedback } from 'src/models/feedback.model';
import { EnrollmentModule } from '../EnrollmentModule/enrollment.module';

@Module({
  imports: [SequelizeModule.forFeature([Feedback]),EnrollmentModule],
  controllers: [FeedbackController],
  providers: [FeedbackService, FeedbackRepository],
})
export class FeedbackModule {}
