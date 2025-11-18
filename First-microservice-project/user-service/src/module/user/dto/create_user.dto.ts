import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateNewUserDTO {
    @IsNotEmpty()
    @IsString()
    username: string;

    @IsString()
    @IsEmail()
    email: string;

    @IsNotEmpty()
    @IsString()
    password: string;
}
