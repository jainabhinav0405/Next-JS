import {  Injectable } from '@nestjs/common';
import { CreateNewUserDTO } from '../dto/create_user.dto';
// import { OtherServiceGatewayService } from 'src/service-gateway/service/other_service.service';
import { UserEntity } from '../entity/user.entity';
import { totalEntriesCountQuery } from '../entity/literal_queries';
import { UserRepository } from '../repository/user.repository';
import { GetAllUsersDto } from '../dto/get-users.dto';
import { KafkaProducerService } from 'src/utils/kafka/service/kafka.producer.service';

@Injectable()
export class UserService {
    constructor(private readonly userRepository: UserRepository,
        private readonly kafkaProducer:KafkaProducerService,
    ) {}

    async getCount() {
        return await UserEntity.findAndCountAll({
            attributes: [
                /**
                 *totalEntriesCountQuery is custom method with the help of this method we can get the count of total entries of value passesd in @value array

                 */
                totalEntriesCountQuery({
                    newPropertyName: 'count_of_admin',
                    //in query condition array we can pass multiple object
                    queryCondition: [
                        {
                            propertyName: 'role',
                            //In value array you can pass multipe values so that you can find count of all
                            value: ['Admin'],
                            //isNotIn: true/false
                        },
                    ],
                }),
            ],
        });
    }

    async getAllUsers(query:GetAllUsersDto){
        const {page,perPage,name,role,city,state} = query;
        const where={} as any;
        if(name) where.name=name;
        if(role) where.role=role;
        if(city) where.city=city;
        if(state) where.state=state;
        return await this.userRepository.findAndCountAll(
            {
                // where object
                ...where,
            },
            {
                // options
                page,
                perPage,
                attributes:['id','name','city','state']
            }
        );
    }

    async createUser(userInfo: CreateNewUserDTO) {
        const user= await this.userRepository.create({
            name: userInfo.username,
            email: userInfo.email,
            password: userInfo.password,
        });
        this.kafkaProducer.emit('user',{
            type:'user-created',
            payload:user,
        })
        return user;
    }

    async getUserById(userId:string){
        const user=this.userRepository.findOne({id:userId},{raw:true});
        return user;
    }
    
}
