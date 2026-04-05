import { InMemoryNotificationsRepository } from "@test/repositories/in-memory-notifications-repository";
import { ReadNotificationUseCase } from "./read-notification-use-case";
import { makeNotification } from "@test/factories/notification.factory";


let sut : ReadNotificationUseCase;
let inMemoryNotificationsRepository : InMemoryNotificationsRepository;

describe('read notification', () => {
  beforeEach(() => {
    inMemoryNotificationsRepository = new InMemoryNotificationsRepository();
    sut = new ReadNotificationUseCase(inMemoryNotificationsRepository);
  })

  it("should be able to read a notification", async () => {
    const notification = makeNotification();
    await inMemoryNotificationsRepository.create(notification);
    await sut.execute({ notificationId: notification.id });

    expect(inMemoryNotificationsRepository.notifications[0].readAt).toEqual(expect.any(Date));
  })

  it("should not be able to read a non existing notification", async () => {
    expect(() => sut.execute({ notificationId: "fake-notification-id" })).rejects.toThrow();
  })
})