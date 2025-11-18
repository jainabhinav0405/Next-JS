import { IsString, IsNotEmpty,IsIn } from 'class-validator';
import { Categories } from 'src/common/constants/course.constants';

export class CreateCourseDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  @IsIn(Object.values(Categories))
  category:string ;
}
