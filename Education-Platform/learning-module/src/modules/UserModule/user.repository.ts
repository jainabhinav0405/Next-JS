import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ERROR_MESSAGE } from 'src/common/constants/app.constants';
import { User } from 'src/models/user.model';
import { threadId } from 'worker_threads';

@Injectable()
export class UserRepository {
  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User,
  ) {}

  async findById(id: string): Promise<User | null> {
    try{
      console.log("finding user in repo");
      return await this.userModel.findByPk(id);
    }catch(err){
      throw new HttpException(ERROR_MESSAGE.USER_NOT_FOUND,HttpStatus.NOT_FOUND);
    }
  }

  async findAll(): Promise<User[]> {
    return this.userModel.findAll();
  }

  async updateById(id: string, updateData: Partial<User>): Promise<boolean> {
    const number=await this.userModel.update({updateData}, {
      where: { id },
    });
    console.log(number);
    if(number[0]==0) return false;
    return true;
  }

  async deleteById(id: string): Promise<number> {
    return this.userModel.destroy({
      where: { id },
    });
  }
}
