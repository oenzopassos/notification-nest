import  { NotificationsRepository } from "@application/repositories/notifications-repository";
import { Injectable } from "@nestjs/common";

interface ICountRecipientNotificationRequest {
  recipientId: string;
}
interface ICountRecipientNotificationResponse {
  count: number;
};

@Injectable()
export class CountRecipientNotificationUseCase {
  constructor(
    private readonly notificationsRepository: NotificationsRepository
  ) {}
  async execute({recipientId}: ICountRecipientNotificationRequest): Promise<ICountRecipientNotificationResponse> {
    const count = await this.notificationsRepository.countManyByRecipientId(recipientId);

    return {
      count
    }
  }
}
