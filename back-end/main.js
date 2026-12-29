import { unreadCount, messagesFor, inboxFor, hideSender } from "./inbox.js";
import { markAsRead } from "./inbox.js";
import { messages } from "./data.js";
import { loadMessages, saveMessages } from "./data.js";

await loadMessages();
console.log(typeof messages, messages);
console.log(unreadCount(messages)); // 3
console.log(messagesFor(messages, "Izen").length);
console.log(messagesFor(messages, "Nobody"));
console.log(hideSender(messages)[0]);
console.log(inboxFor(messages, "Izen"));
markAsRead(messages, (message) => message.id === 2);
await saveMessages();
