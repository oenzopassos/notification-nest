import { InMemoryNotificationsRepository } from "@test/repositories/in-memory-notifications-repository";
import { UnreadNotificationUseCase } from "./unread-notification-use-case";
import { makeNotification } from "@test/factories/notification.factory";

let inMemoryNotificationsRepository: InMemoryNotificationsRepository;
let sut: UnreadNotificationUseCase;
describe(('unread notification'), () => {
  beforeEach(() => {
    inMemoryNotificationsRepository = new InMemoryNotificationsRepository();
    sut = new UnreadNotificationUseCase(inMemoryNotificationsRepository);
  })

  it("should be able to unread a notification", async () => {
    const notification = makeNotification({ readAt: new Date() });
    await inMemoryNotificationsRepository.create(notification);
    await sut.execute({ notificationId: notification.id });

    expect(inMemoryNotificationsRepository.notifications[0].readAt).toBeNull();
  })

  it("should not be able to unread a non existing notification", async () => {
    expect(() => sut.execute({ notificationId: "fake-notification-id" })).rejects.toThrow();
  })
})