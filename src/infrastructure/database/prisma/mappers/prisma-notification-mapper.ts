import { Notification } from '@application/entities/notification/notification';
import { Notification as RawNotification} from '../../../../../prisma/generated/prisma/client';
import { Content } from '@application/entities/value-objects/content';

export class PrismaNotificationsMapper {
  static toPrisma(notification: Notification) {
    return {
      id: notification.id,
      recipientId: notification.recipientId,
      content: notification.content.value,
      category: notification.category,
      readAt: notification.readAt,
      canceledAt: notification.canceledAt,
      createdAt: notification.createdAt,
    };
  }

  static toDomain(raw: RawNotification): Notification {
    return new Notification({
      category: raw.category,
      content: new Content(raw.content),
      recipientId: raw.recipientId,
      readAt: raw.readAt,
      createdAt: raw.createdAt,
      canceledAt: raw.canceledAt,
    }, raw.id
  )
  }
}
