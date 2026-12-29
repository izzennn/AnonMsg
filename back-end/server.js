import app from "./app.js";
import { loadMessages } from "./data.js";

await loadMessages();
app.listen(3000, (error) => {
  if (error) throw error;
  console.log("Listening on http://localhost:3000");
});
