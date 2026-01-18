import { Module } from '@nestjs/common';
import { MailService } from './mail.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
    MailerModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        transport: {
          host: configService.get('smtp.host'),
          port: configService.get('smtp.port'),
          auth: {
            user: configService.get('smtp.username'),
            pass: configService.get('smtp.password'),
          },
          secure: configService.get('smtp.secure'),
        },
        defaults: {
          from: `ACinema ${configService.get('smtp.fromAddress')}`,
        },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [MailService],
  exports: [MailService],
})
export class MailModule {}
