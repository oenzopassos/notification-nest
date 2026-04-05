import  { NotificationsRepository } from "@application/repositories/notifications-repository";
import { NotificationNotFound } from "./errors/notification-not-found";
import {  Injectable } from "@nestjs/common";

interface IUnreadNotificationRequest {
  notificationId: string;
}

type IUnreadNotificationResponse = void;

@Injectable()
export class UnreadNotificationUseCase {
  constructor(
    private readonly notificationRepository: NotificationsRepository
  ) {}
  async execute({notificationId}: IUnreadNotificationRequest): Promise<IUnreadNotificationResponse> {
    const notification = await this.notificationRepository.findById(notificationId);

    if (!notification) {
      throw new NotificationNotFound();
    }

    notification.unread();

    await this.notificationRepository.save(notification);
  }
}