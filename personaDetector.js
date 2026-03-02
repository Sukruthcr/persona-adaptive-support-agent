import { callOpenAI } from "./openaiClient.js";

export async function detectPersonaAndSentiment(message) {
  const prompt = `
Analyze the following customer message.

Return strictly in JSON format:
{
  "persona": "technical_expert | frustrated_user | business_executive",
  "sentiment": "positive | neutral | negative"
}

Message: "${message}"
`;

  const text = await callOpenAI(prompt);

  try {
    return JSON.parse(text);
  } catch {
    return {
      persona: "frustrated_user",
      sentiment: "negative"
    };
  }
}