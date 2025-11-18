import {IsString,IsNumber,IsNotEmpty} from 'class-validator'

export class CreateUserDto{
    @IsNumber()
    @IsNotEmpty()
    id:number;
    @IsString()
    username:string;
    @IsNumber()
    age:number;
}