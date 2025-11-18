import { IsNotEmpty, IsString, IsOptional, MaxLength, MIN, Min, Max, IsNumber } from 'class-validator';

export class CreateFeedbackDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(500)
  comment: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(5)
  rating: number; 
}
