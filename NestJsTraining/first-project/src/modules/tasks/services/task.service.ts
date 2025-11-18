import { BadRequestException, Inject, Injectable, NotFoundException, ValidationPipe } from "@nestjs/common";
import {Task} from "../interfaces/task.interface"
import { CreateTaskDto } from "../dto/createTaskDto";
import { UpdateTaskDto } from "../dto/update-TaskDto";
import { Tasks } from "src/models/tasks.model";
import { InjectModel } from "@nestjs/sequelize";


@Injectable()
export class TaskService{
    constructor(@InjectModel(Tasks) private taskModel:typeof Tasks){}

    async getAllTasks():Promise<Task[]>{
        const tasks=await this.taskModel.findAll({raw:true});
        return tasks;
    }

    async getTaskById(id:number):Promise<Task>{
        const task=await this.taskModel.findByPk(id);
        if(!task){
            throw new NotFoundException;
        }
        return task;
    }

    async postNewTask(newTask:CreateTaskDto){
        await this.taskModel.create({...newTask});
    }

    async updateTask(id:number,updatedTask:UpdateTaskDto){
        const task=await this.taskModel.findByPk(id);
        if(!task){
            throw new NotFoundException;
        };
        if(!task) return task;
        const updateTask=await this.taskModel.update({...updatedTask},{where:{taskId:id}})
    }
    
}