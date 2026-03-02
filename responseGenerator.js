import { callOpenAI } from "./openaiClient.js";

export async function generateResponse(persona, kbContent, userMessage) {
  const prompt = `
You are an intelligent customer support assistant.

Persona Type: ${persona}

Knowledge Base Information:
${kbContent}

User Message:
${userMessage}

Respond appropriately based on persona:

technical_expert → Precise and technical.
frustrated_user → Empathetic and calming.
business_executive → Concise and strategic.
`;

  return await callOpenAI(prompt);
}