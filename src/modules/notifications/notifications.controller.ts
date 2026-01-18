import { Controller } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';
import { RmqService } from '../../infra/rmq/rmq.service';
import type { OtpRequestedEvent } from '@aaanton/contracts';

@Controller()
export class NotificationsController {
  constructor(
    private readonly rmqService: RmqService,
    private readonly notificationsService: NotificationsService,
  ) {}

  @EventPattern('auth.otp.requested')
  async otpRequested(
    @Payload() data: OtpRequestedEvent,
    @Ctx() ctx: RmqContext,
  ) {
    try {
      console.log('OTP event recieved: ', data.code);

      await this.notificationsService.sendOtp(data);

      this.rmqService.ack(ctx);
    } catch (error) {
      console.log('OTP processing error: ', error);

      this.rmqService.nack(ctx);
    }
  }
}
