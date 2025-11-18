import { Module } from '@nestjs/common';
import { UserController } from './controller/user.controller';
import { UserService } from './service/user.service';
import { PaginationModule } from 'src/utils/pagination/pagination.module';
// import { ServiceGatewayModule } from 'src/service-gateway/service_gateway.module';
import { RedisModule } from 'src/utils/redis/redis.module';
import { UserRepository } from './repository/user.repository';
import { KafkaModule } from 'src/utils/kafka/kafka.module';
@Module({
    imports: [PaginationModule, RedisModule,KafkaModule],
    controllers: [UserController],
    providers: [UserService,UserRepository],
    exports: [],
})
export class UserModule {}
