import { Injectable } from '@nestjs/common';
import { EventPattern, Payload, Ctx, RmqContext } from '@nestjs/microservices';

@Injectable()
export class EmailService {
  @EventPattern('post.created') // listens to post.created events
  handleFanoutEmail(@Payload() data: any, @Ctx() ctx: RmqContext) {
    console.log('Email Service received FANOUT message:', data);

    // Acknowledge the message to RabbitMQ
    const channel = ctx.getChannelRef();
    const msg = ctx.getMessage();
    channel.ack(msg);
  }
}