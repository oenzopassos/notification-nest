import { Module } from '@nestjs/common';
import { NotificationsController } from './controller/notifications.controller';
import { DatabaseModule } from '../database/database.module';
import { SendNotificationUseCase } from '@application/use-cases/send-notification-use-case';
import { CancelNotificationUseCase } from '@application/use-cases/cancel-notification-use-case';
import { CountRecipientNotificationUseCase } from '@application/use-cases/count-recipient-notification-use-case';
import { ReadNotificationUseCase } from '@application/use-cases/read-notification-use-case';
import { UnreadNotificationUseCase } from '@application/use-cases/unread-notification-use-case';
import { GetRecipientNotificationsUseCase } from '@application/use-cases/get-recipient-notifications-use-case';

@Module({
  imports: [ DatabaseModule],
  controllers: [
      NotificationsController
  ],
  providers: [
    SendNotificationUseCase,
    CancelNotificationUseCase,
    CountRecipientNotificationUseCase,
    ReadNotificationUseCase,
    UnreadNotificationUseCase,
    GetRecipientNotificationsUseCase,
  ],
})
export class HttpModule {}
