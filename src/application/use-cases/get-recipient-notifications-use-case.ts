import { NotificationsRepository } from '@application/repositories/notifications-repository';
import { Notification } from '@application/entities/notification/notification';
import { Injectable } from '@nestjs/common';

interface IGetRecipientNotificationsRequest {
  recipientId: string;
}

interface IGetRecipientNotificationsResponse {
  notifications: Notification[];
}

@Injectable()
export class GetRecipientNotificationsUseCase {
  constructor(private notificationRepository: NotificationsRepository) {}

  async execute({ recipientId }: IGetRecipientNotificationsRequest): Promise<IGetRecipientNotificationsResponse> {
    const notifications = await this.notificationRepository.findManyByRecipientId(recipientId);

    return { notifications };
  }
}
