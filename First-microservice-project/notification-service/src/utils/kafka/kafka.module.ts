import { Module } from "@nestjs/common";
import { KafkaConsumerService } from "./service/kafka.consumer.service";

@Module({
    imports:[],
    providers:[KafkaConsumerService],
    exports:[KafkaConsumerService],
})
export class KafkaModule{};