import fs from "fs";

const kb = JSON.parse(fs.readFileSync("./knowledgeBase.json"));

export function retrieveKB(message) {
  const lowerMsg = message.toLowerCase();

  for (const key in kb) {
    if (lowerMsg.includes(key)) {
      return kb[key];
    }
  }

  return "No relevant documentation found in knowledge base.";
}