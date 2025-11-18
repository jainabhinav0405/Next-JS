import { IsOptional, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { Default } from 'sequelize-typescript';

export class GetCoursesDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number=1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number=10;

  @IsOptional()
  sort?: string;

  @IsOptional()
  title?: string;

  @IsOptional()
  category?: string;

  @IsOptional()
  instructorId?: string;

}
