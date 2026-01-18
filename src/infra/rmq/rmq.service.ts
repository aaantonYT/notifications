import { Injectable, Logger } from '@nestjs/common';
import { RmqContext } from '@nestjs/microservices';

@Injectable()
export class RmqService {
  private readonly logger = new Logger(RmqService.name);

  ack(ctx: RmqContext): void {
    const channel = ctx.getChannelRef();
    const msg = ctx.getMessage();
    const tag = msg?.fields?.deliveryTag;

    if (!tag) return;

    channel.ack(msg);

    this.logger.debug(`ACK (pattern: ${ctx.getPattern()}, tag: ${tag})`);
  }

  nack(ctx: RmqContext, requeue = false): void {
    const channel = ctx.getChannelRef();
    const msg = ctx.getMessage();
    const tag = msg?.fields?.deliveryTag;

    if (!tag) return;

    channel.nack(msg, false, requeue);

    if (requeue) {
      this.logger.warn(
        `NACK response: (pattern: ${ctx.getPattern()}, tag: ${tag})`,
      );
    } else {
      this.logger.error(
        `NACK drop (pattern: ${ctx.getPattern()}, tag: ${tag})`,
      );
    }
  }
}
