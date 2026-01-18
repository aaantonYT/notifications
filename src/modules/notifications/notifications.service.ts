import type { OtpRequestedEvent } from '@aaanton/contracts';
import { Injectable } from '@nestjs/common';
import { MailService } from '../../infra/mail/mail.service';

@Injectable()
export class NotificationsService {
  constructor(private readonly mailService: MailService) {}

  async sendOtp(data: OtpRequestedEvent) {
    const { identifier, type, code } = data;

    if (data.type === 'email') {
      await this.mailService.sendOtp(identifier, code);
    } else {
      console.log('SMS');
    }
  }
}
