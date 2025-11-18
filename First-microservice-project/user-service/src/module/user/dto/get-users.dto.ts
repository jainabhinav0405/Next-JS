import { IsEnum, IsOptional, IsString } from 'class-validator';
import { PaginationDto } from 'src/utils/pagination/dto/paginationQueryParam.dto';
import { USER_ROLE } from '../constants/user.constants';

export class GetAllUsersDto extends PaginationDto{
    @IsOptional()
    @IsString()
    name:string;

    @IsOptional()
    @IsEnum(USER_ROLE)
    role:string;

    @IsOptional()
    @IsString()
    email:string

    @IsOptional()
    @IsString()
    city:string

    @IsOptional()
    @IsString()
    state:string

}