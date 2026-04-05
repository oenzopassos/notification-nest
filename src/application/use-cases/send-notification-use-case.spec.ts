import { InMemoryNotificationsRepository } from '@test/repositories/in-memory-notifications-repository';
import { SendNotificationUseCase } from './send-notification-use-case';


let inMemoryNotificationsRepository : InMemoryNotificationsRepository;
let sut : SendNotificationUseCase;

describe('send a notification', () => {
  beforeEach(() => {
    inMemoryNotificationsRepository = new InMemoryNotificationsRepository();
      sut = new SendNotificationUseCase(inMemoryNotificationsRepository);
  });
  it('should be able to create a notification', async () => {

  const { notification } = await sut.execute({
      recipientId: 'example-recipient-id',
      content: 'You have a new notification',
      category: 'social',
    });

    expect(inMemoryNotificationsRepository.notifications).toHaveLength(1);
    expect(inMemoryNotificationsRepository.notifications[0]).toEqual(notification);
  });
});
