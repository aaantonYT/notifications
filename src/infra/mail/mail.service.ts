import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MailService {
  constructor(private readonly mailer: MailerService) {}

  async sendOtp(email: string, code: string) {
    const html = `<h1>Confirmation code: ${code}</h1>`;

    await this.mailer.sendMail({
      to: email,
      subject: 'Your 6-digits code',
      html,
    });
  }
}
