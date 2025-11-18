import {IsString,IsNotEmpty, IsNumber} from 'class-validator';

export class CreateTaskDto{
    @IsString()
    title:string;

    @IsString()
    subject:string

    @IsNumber()
    dueDays:number
}