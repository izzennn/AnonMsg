import express from "express";
import morgan from "morgan";
import bcrypt from "bcrypt";
import cors from "cors";
import { User } from "./models/User.js";
import { Message } from "./models/Messages.js";

const app = express();
app.use(morgan("dev"));
app.use(express.json());
app.use(cors());

// first feature: Create an Account
app.post("/signup", async (request, response) => {
  //console.log(request.body);
  const name = request.body.username;
  const password = request.body.password;
  const hash = await bcrypt.hash(password, 10);
  if (typeof name != "string") {
    return response.status(400).json({ error: "Username is required" });
  }
  if (name.length === 0) {
    return response.status(400).json({ error: "Username is required" });
  }
  if (typeof password != "string") {
    return response.status(400).json({ error: "Password is required" });
  }
  if (password.length < 8) {
    return response
      .status(400)
      .json({ error: "Password length must be greater than 8" });
  }
  // check that username must be unique
  if (await User.findOne({ username: name })) {
    return response.status(400).json({ error: "Username is taken" });
  } else {
    await User.create({ username: name, password: hash });
    response.status(201).json({ username: name });
  }
});

// 2nd Feature: Log in
app.post("/login", async (request, response) => {
  //console.log(request.body);
  const name = request.body.username;
  const password = request.body.password;
  if (typeof name != "string") {
    return response.status(400).json({ error: "Username is required" });
  }
  if (name.length === 0) {
    return response.status(400).json({ error: "Username is required" });
  }
  if (typeof password != "string") {
    return response.status(400).json({ error: "Password is required" });
  }
  // check that username exists and password matches
  let exists = false;
  let pass = false;
  const user = await User.findOne({ username: name });
  if (user) {
    exists = true;
    const hashedPass = user.password;
    const correct = await bcrypt.compare(password, hashedPass);
    if (correct) {
      pass = true;
    }
  }
  if (!exists || !pass) {
    return response
      .status(401)
      .json({ error: "Username or Password is incorrect" });
  }
  if (exists && pass) {
    return response.status(201).json({ username: user.username });
  }
});

app.post("/echo", (request, response) => {
  console.log(request.body); // look at what arrived
  response.json(request.body); // send the same thing back
});

export default app;
