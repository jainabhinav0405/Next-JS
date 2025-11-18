import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import {Kafka,Producer} from "kafkajs"

@Injectable()
export class KafkaProducerService implements OnModuleInit ,OnModuleDestroy{
    private kafka=new Kafka({
        clientId:'user-notification',
        brokers:['localhost:9092'],
        // connectionTimeout
    })


    private producer: Producer= this.kafka.producer({
        allowAutoTopicCreation:true
        // createPartioner
    });

    async onModuleInit() {
        this.producer.connect();
    }
    async onModuleDestroy() {
        this.producer.disconnect();
    }

    async emit(topic:string,message:any){
        await this.producer.send({
            // key: to determine the partitio
            topic,
            messages:[{value:JSON.stringify(message)}]
            // timesatmp
            // header: some meta data
        })
    }
}