import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from 'src/models/user.model';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { UserRepository } from './user.repository';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { CourseModule } from '../CourseModule/course.module';

@Module({
  imports: [SequelizeModule.forFeature([User]),CourseModule],
  controllers: [UserController],
  providers: [UserService, UserRepository],
  exports: [UserService], // if needed by other modules
})
export class UserModule {}
