import { Injectable } from '@nestjs/common';
import { Notification } from '../entities/notification/notification';
import { Content } from '../entities/value-objects/content';
import { NotificationsRepository } from '../repositories/notifications-repository';

interface ISendNotificationRequest {
  recipientId: string;
  content: string;
  category: string;
}

interface ISendNotificationResponse {
  notification: Notification;
}

@Injectable()
export class SendNotificationUseCase {
  constructor(
    private notificationRepository: NotificationsRepository,
  ) {}
  async execute({
    recipientId,
    content,
    category,
  }: ISendNotificationRequest): Promise<ISendNotificationResponse> {
    const notification = new Notification({
      recipientId,
      content: new Content(content),
      category,
    });
    await this.notificationRepository.create(notification);

    return { notification };
  }
}
