import express from "express";
import morgan from "morgan";
import { inboxFor } from "./inbox.js";
import { messages } from "./data.js";

const app = express();
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (request, response) => {
  response.send("Hello from Express");
});

app.get("/inbox/:name", (request, response) => {
  const name = request.params.name;
  const inbox = inboxFor(messages, name);
  response.json(inbox);
});

app.post("/echo", (request, response) => {
  console.log(request.body); // look at what arrived
  response.json(request.body); // send the same thing back
});

export default app;
