import dotenv from "dotenv";
dotenv.config();

export async function callGemini(prompt) {
  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent?key=" + process.env.GOOGLE_API_KEY,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    }
  );

  const data = await response.json();

  if (!data.candidates) {
    console.error("Gemini Error:", data);
    throw new Error("Gemini API failed");
  }

  return data.candidates[0].content.parts[0].text;
}