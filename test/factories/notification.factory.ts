import { Notification,  INotificationProps } from "@application/entities/notification/notification";
import { Content } from "@application/entities/value-objects/content";

type Override = Partial<INotificationProps>

export function makeNotification(override: Override = {}){
  return new Notification({
      category: "social",
      content: new Content("You have a new friend request"),
      recipientId: "recipient-1",
       ...override
  });
}