import { IsString } from "class-validator";

export class UpdateTaskDto{
    @IsString()
    status:"TODO" | "COMPLETED" | "ONGOING"
}