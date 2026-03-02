import express from "express";
import cors from "cors";
import fs from "fs";
import { detectPersonaAndSentiment } from "./personaDetector.js";
import { retrieveKB } from "./kbRetriever.js";
import { generateResponse } from "./responseGenerator.js";
import { checkEscalation } from "./escalation.js";

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("."));

app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;
    console.log("\n📩 Incoming Message:", userMessage);

    // 1️⃣ Persona + Sentiment Detection
    const analysis = await detectPersonaAndSentiment(userMessage);
    const persona = analysis.persona;
    const sentiment = analysis.sentiment;

    console.log("🧠 Persona:", persona);
    console.log("📊 Sentiment:", sentiment);

    // 2️⃣ KB Retrieval
    const kbContent = retrieveKB(userMessage);
    console.log("📚 KB Content:", kbContent);

    // 3️⃣ Escalation Check
    const escalate = checkEscalation(persona, sentiment, userMessage);

    if (escalate) {
      const escalationData = {
        timestamp: new Date().toISOString(),
        persona,
        sentiment,
        issue: userMessage
      };

      console.log("🚨 Escalation Triggered:");
      console.log(escalationData);

      // Save escalation to file (professional touch)
      fs.appendFileSync(
        "escalation_logs.json",
        JSON.stringify(escalationData) + "\n"
      );

      return res.json({
        escalate: true,
        message:
          "Thank you for your patience. I've forwarded your request to a human support specialist.",
        context: escalationData
      });
    }

    // 4️⃣ Generate AI Response
    const response = await generateResponse(
      persona,
      kbContent,
      userMessage
    );

    console.log("🤖 AI Response Generated\n");

    res.json({
      escalate: false,
      persona,
      sentiment,
      response
    });

  } catch (error) {
    console.error("❌ ERROR:", error);
    res.status(500).send("Server error");
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});