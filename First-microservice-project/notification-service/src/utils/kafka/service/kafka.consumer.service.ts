import { Injectable, OnModuleInit } from "@nestjs/common";
import {Consumer, Kafka} from "kafkajs"

@Injectable()
export class KafkaConsumerService implements OnModuleInit {
    private kafka=new Kafka({
        clientId:'notification-client',
        brokers:['localhost:9092'],
    })
    
    private consumer : Consumer= this.kafka.consumer({
        groupId:'notification-group'
    });

    async onModuleInit() {
        this.consumer.connect();

        const topics=['user'];
        for(const topic of topics){
            await this.consumer.subscribe({topic})
        }

        await this.consumer.run({
        eachMessage: async ({ topic,message }) => {
            const content = message.value.toString();
            console.log(`\nReceived notification on topic [${topic}]: ${content}`);
        },
        });

    }
}