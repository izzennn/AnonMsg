import app from "./app.js";
import mongoose from "mongoose";
import { loadMessages } from "./data.js";

process.loadEnvFile();
await mongoose.connect(process.env.DB_CONNECTION_STRING);
console.log("Connected to MongoDB");

await loadMessages();
app.listen(3000, (error) => {
  if (error) throw error;
  console.log("Listening on http://localhost:3000");
});
