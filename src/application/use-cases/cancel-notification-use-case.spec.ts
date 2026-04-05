import { InMemoryNotificationsRepository } from "@test/repositories/in-memory-notifications-repository";
import { CancelNotificationUseCase } from "./cancel-notification-use-case";
import { Notification } from "@application/entities/notification/notification";
import { Content } from "@application/entities/value-objects/content";
import { NotificationNotFound } from "./errors/notification-not-found";
import { makeNotification } from "@test/factories/notification.factory";

let notificationsRepository: InMemoryNotificationsRepository;
let sut: CancelNotificationUseCase;
describe('cancel a notification', () => {
  beforeEach(() => {
    notificationsRepository = new InMemoryNotificationsRepository();
    sut = new CancelNotificationUseCase(notificationsRepository);
  });


  it('should be able to cancel a notification', async () => {
    const notification = makeNotification();

  notificationsRepository.create(notification);

    await sut.execute({
      notificationId: notification.id
    })

    expect(notificationsRepository.notifications[0].canceledAt).toEqual(expect.any(Date));
  });

  it('should not be able to cancel a non existing notification', async () => {

    expect(() => {
      return sut.execute({
        notificationId: 'non-existing-notification-id'
      });
    }).rejects.toThrow(NotificationNotFound);
});
});