import {Injectable,PipeTransform,ArgumentMetadata,BadRequestException} from "@nestjs/common"
import {validate} from "class-validator"
import {plainToInstance} from "class-transformer"

@Injectable()
export class ValidationPipe implements PipeTransform{
    async transform(value: any, {metatype}: ArgumentMetadata) {
        // transform or return error
        if(!metatype || !this.toValidate(metatype)){
            return value; // already of correct type
        }
        const object=plainToInstance(metatype,value); // convert the coming js object to typed object
        const error=await validate(object);
        if(error.length>0){
            throw new BadRequestException('Invalid Input');
        }
        return value;
    }
    private toValidate(metatype:Function):boolean{
        const types:Function[]=[String,Boolean,Number,Array,Object];
        return !types.includes(metatype);
    }
}

