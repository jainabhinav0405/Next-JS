import { IsEmail, IsNotEmpty, IsString, MinLength, IsOptional, IsIn, IsStrongPassword } from 'class-validator';
import {UserRole} from "src/common/constants/user.constants"

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsEmail()
  email: string;

  @IsString() // or i can use the @matches decorator
  @IsStrongPassword({
    minLength:6,
    minNumbers:1,
    minSymbols:1,
    minLowercase:1,
  },{message:"password too weak"})
  password: string;

  @IsOptional()
  @IsIn(Object.values(UserRole))
  role?: string;
}
