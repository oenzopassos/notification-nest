import  { NotificationsRepository } from "@application/repositories/notifications-repository";
import { NotificationNotFound } from "./errors/notification-not-found";
import { Injectable } from "@nestjs/common";

interface ICancelNotificationRequest {
  notificationId: string;
}

type ICancelNotificationResponse = void;

@Injectable()
export class CancelNotificationUseCase {
  constructor(
    private readonly notificationsRepository: NotificationsRepository
  ) {}
 async execute({notificationId}: ICancelNotificationRequest): Promise<ICancelNotificationResponse> {

  const notification = await this.notificationsRepository.findById(notificationId);

  if(!notification){
    throw new NotificationNotFound();
  }

  notification.cancel();

  await this.notificationsRepository.save(notification);
 }
}