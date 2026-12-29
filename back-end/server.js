import { createServer } from "node:http";
import { unreadCount, messagesFor, inboxFor, hideSender } from "./inbox.js";
import { markAsRead } from "./inbox.js";
import { messages } from "./data.js";
import { loadMessages, saveMessages } from "./data.js";

const server = createServer((request, response) => {
  console.log(request.method, request.url);
  if (request.method === "GET" && request.url === "/") {
    response.end("Hello from my server");
  } else {
    response.statusCode = 404;
    response.end("Not found");
  }
  console.log(request.url);
  const parts = request.url.split("/");
  const name = parts.at(-1);
  console.log(inboxFor(messages, name));
});
await loadMessages();
server.listen(3000, () => console.log("Listening on http://localhost:3000"));
