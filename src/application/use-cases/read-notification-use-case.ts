import  { NotificationsRepository } from "@application/repositories/notifications-repository";
import { NotificationNotFound } from "./errors/notification-not-found";
import { Injectable } from "@nestjs/common";

interface IReadNotificationRequest {
  notificationId: string;
}

type IReadNotificationResponse = void;

@Injectable()
export class ReadNotificationUseCase {
  constructor(
    private notificationRepository: NotificationsRepository
  ) {}
  async execute({notificationId}: IReadNotificationRequest): Promise<IReadNotificationResponse> {
    const notification = await this.notificationRepository.findById(notificationId);

    if (!notification) {
      throw new NotificationNotFound();
    }

    notification.read();

    await this.notificationRepository.save(notification);
  }
}