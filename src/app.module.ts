import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RmqModule } from './infra/rmq/rmq.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { MailModule } from './infra/mail/mail.module';
import config from './config/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config],
      expandVariables: true,
    }),
    RmqModule,
    NotificationsModule,
    MailModule,
  ],
})
export class AppModule {}
