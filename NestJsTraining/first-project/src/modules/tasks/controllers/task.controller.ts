import { Controller,Post,Get,Param,Body, Inject, Patch, HttpException, HttpStatus} from "@nestjs/common";
import { TaskService } from "../services/task.service";
import { CreateTaskDto } from "../dto/createTaskDto";
import { Task } from "../interfaces/task.interface";
import { LoggerService } from "../services/logger.service";
import { MAX_TASK } from "src/common/constants/tasks.constants";
import { UpdateTaskDto } from "../dto/update-TaskDto";
import { ValidationPipe } from "src/common/pipes/validation.pipe";

@Controller('todos')
export class TaskController {
  constructor(private readonly taskService:TaskService) {} // cunstructor based injection

  @Post()
  async createTask(@Body() task: CreateTaskDto): Promise<string> {
    try{
      await this.taskService.postNewTask(task)
      return "Done";
    }catch(err){
      throw new HttpException("Resource not Created",HttpStatus.BAD_REQUEST);
    }
   
  }

  @Get()
  async getAllTasks():Promise<Task[]>{
    try{
    return await this.taskService.getAllTasks();
    }catch(err){
      throw new HttpException("Not Found",HttpStatus.BAD_REQUEST)
    }
  }

  @Get('/:id')
  async getTaskById(@Param('id') id : number ):Promise<Task>{
    try{
      return await this.taskService.getTaskById(id)
    }catch(err){
      throw new HttpException('Not Found',HttpStatus.NOT_FOUND)
    }
    
  }

  @Patch('/:id')
  async updateTask(@Param('id') id:number,@Body() task:UpdateTaskDto):Promise<string>{
    try{
      await this.taskService.updateTask(id,task);
      return "Updated";
    }catch(err){
      throw new HttpException("Not found",HttpStatus.NOT_FOUND)
    }
  }

}