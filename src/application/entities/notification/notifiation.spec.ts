import { Notification } from "./notification";
import { Content } from "../value-objects/content";

describe("Notification", () => {
  it("should be able to create a notification", () => {
      const notification = new Notification({
        recipientId: "recipient-id",
        content: new Content("This is a notification"),
        category: "social",
      });

      expect(notification).toBeTruthy();
  })
})