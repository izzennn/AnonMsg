import { readFile, writeFile } from "node:fs/promises";
export let messages = [];

export async function loadMessages() {
  try {
    const text = await readFile("messages.json", "utf8");
    messages = JSON.parse(text);
  } catch (error) {
    console.log(error.message);
    messages = [];
  }
}

export async function saveMessages() {
  const json = JSON.stringify(messages);
  await writeFile("messages.json", json);
}
