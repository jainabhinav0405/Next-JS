import {
  Controller,
  Get,
  Param,
  Put,
  Body,
  Delete,
  Patch,
  Req,
  Query,
} from '@nestjs/common';
import { UserService } from './user.service';
import { Roles } from 'src/common/decorators/roles.decorators';
import { UserRole } from 'src/common/constants/user.constants';
import { UpdateUserDto } from './dto/update-user.dto';
import { BASE_URL } from 'src/common/constants/app.constants';
import { Course } from 'src/models/course.model';
import { GetUser } from 'src/common/decorators/get-user.decorator';
import { User } from 'src/models/user.model';
import { Public } from 'src/common/decorators/public.decorator';

@Controller(`${BASE_URL}users`)
// @Roles(UserRole.ADMIN,UserRole.INSTRUCTOR,UserRole.STUDENT)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('myCourses')
  @Roles(UserRole.INSTRUCTOR,UserRole.ADMIN)
  async getMyCourses(@GetUser() user:User,@Req() req:any):Promise<Course[]>{
    return await this.userService.getMyCourses(user.id,req.pagination);
  }

  @Get('recommendations')
  @Roles(UserRole.STUDENT)
  async getRecommendations(@GetUser() user:User,@Req() req:any):Promise<Course[]>{
    console.log("get Recommemdations");
    return await this.userService.getRecommendations(user.id,req.pagination);
  }

  @Get('test')
  testFunction(@Req() req:any){
    console.log("pagination",req.query.pagination);
  }

  // GET /users
  @Get()
  @Public()
  // @Roles(UserRole.ADMIN)
  async getAllUsers() {
    console.log("get all users");
    return await this.userService.getAllUsers();
  }

  // GET /users/:id
  @Get(':userId')
  async findOne(@Param('userId') id: string) {
    console.log("finding user");
    return await this.userService.findById(id);
  }

  // PUT /users/:id
  @Patch(':userId')
  @Roles(UserRole.ADMIN, UserRole.INSTRUCTOR, UserRole.STUDENT)
  update(@Param('userId') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(id, updateUserDto);
  }

  // DELETE /users/:id
  @Delete(':userId')
  remove(@Param('userId') id: string) {
    return this.userService.remove(id);
  }
}
