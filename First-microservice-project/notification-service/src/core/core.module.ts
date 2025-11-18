import { Module } from '@nestjs/common';
import ConfigModule from './config.module';
import { ErrorModule } from 'src/utils/error/error.module';
import { WinstonModule } from 'nest-winston';
import { DebuggerModule } from 'src/utils/debugger/debugger.module';
import { PaginationModule } from 'src/utils/pagination/pagination.module';
// import { ServiceGatewayModule } from 'src/service-gateway/service_gateway.module';
import { DebuggerService } from 'src/utils/debugger/service/debugger.service';
import { KafkaModule } from 'src/utils/kafka/kafka.module';

@Module({
    imports: [
        // Config setup for environment file and values
        ConfigModule,

        // Winston setup for logging
        WinstonModule.forRootAsync({
            inject: [DebuggerService],
            imports: [DebuggerModule],
            useFactory: (debuggerService: DebuggerService) =>
                debuggerService.createLogger(),
        }),

        // Error Module
        ErrorModule,


        // Pagination Modules
        PaginationModule,

        // Kafka Module,
        KafkaModule

    ],
})
export class CoreModule {}
