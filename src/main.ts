import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Connect as RabbitMQ microservice (fanout)
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://localhost:5672'],
      exchange: 'post_fanout_exchange',
      exchangeType: 'fanout', // FANOUT exchange
      queue: 'email_fanout_queue', // It is unique queue for email service
      queueOptions: { durable: true },
      noAck: false,
    },
  });

  await app.startAllMicroservices();
  console.log('Email Service is running for RabbitMQ Integration');
}

bootstrap();
