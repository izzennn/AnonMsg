import express from "express";
import morgan from "morgan";
import { inboxFor, hideSender } from "./inbox.js";
import { User } from "./models/User.js";
import { Message } from "./models/Messages.js";

const app = express();
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (request, response) => {
  response.send("Hello from Express");
});

app.get("/inbox/:name", async (request, response) => {
  const name = request.params.name;
  const user = await User.findOne({ username: name });
  const messages = await Message.find({ to: user._id }).select("text read");
  response.json(messages);
});

app.post("/echo", (request, response) => {
  console.log(request.body); // look at what arrived
  response.json(request.body); // send the same thing back
});

export default app;
