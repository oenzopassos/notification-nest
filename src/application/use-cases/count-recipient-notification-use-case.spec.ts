import  { InMemoryNotificationsRepository } from "@test/repositories/in-memory-notifications-repository";
import  { CountRecipientNotificationUseCase } from "./count-recipient-notification-use-case";
import { makeNotification } from "@test/factories/notification.factory";

let inMemoryNotificationsRepository : InMemoryNotificationsRepository;
let sut : CountRecipientNotificationUseCase;
describe("count recipient notifications", () => {
  beforeEach(() => {
    inMemoryNotificationsRepository = new InMemoryNotificationsRepository();
    sut = new CountRecipientNotificationUseCase(inMemoryNotificationsRepository);
  })

it("should be able to count recipient notifications", async () => {

  await inMemoryNotificationsRepository.create(makeNotification());
  await inMemoryNotificationsRepository.create(makeNotification());
  await inMemoryNotificationsRepository.create(makeNotification({ recipientId: "recipient-2" }));

 const {count} = await sut.execute({
    recipientId: "recipient-1"
  });

  expect(count).toEqual(2);
})

})