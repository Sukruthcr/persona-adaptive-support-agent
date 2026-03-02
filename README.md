# Persona-Adaptive Customer Support Agent

## 📌 Overview

This project implements a Persona-Adaptive Customer Support Agent capable of:

- Detecting customer persona (technical expert, frustrated user, business executive)
- Performing sentiment analysis
- Retrieving relevant Knowledge Base (KB) content
- Adapting response tone based on identified persona
- Escalating to a human agent with structured context handoff when necessary

The system is designed using a modular AI architecture and integrates an LLM for intelligent reasoning.

---

## 🚀 Features

### 1️⃣ Persona Detection
The system classifies user messages into:
- `technical_expert`
- `frustrated_user`
- `business_executive`

### 2️⃣ Sentiment Analysis
Each message is also analyzed for sentiment:
- Positive
- Neutral
- Negative

### 3️⃣ Knowledge Base Retrieval
A lightweight rule-based KB retrieval module fetches relevant documentation based on user queries.

### 4️⃣ Tone-Adaptive Response Generation
The response tone dynamically adjusts based on persona:

- **Technical Expert** → Direct, precise, structured
- **Frustrated User** → Empathetic, calming, supportive
- **Business Executive** → Concise, professional, strategic

### 5️⃣ Escalation Engine
The system escalates conversations when:
- The user explicitly requests a human
- Strong negative sentiment + escalation keywords are detected

Escalation includes structured context handoff:
- Persona
- Sentiment
- Timestamp
- User issue

Escalations are logged in `escalation_logs.json`.

---

## 🧠 System Architecture

```
User Message
        ↓
Persona & Sentiment Detection (LLM)
        ↓
Knowledge Base Retrieval
        ↓
Tone-Adaptive Response Generator
        ↓
Escalation Decision Engine
        ↓
AI Response OR Human Escalation
```

The architecture is modular and can easily integrate with CRM systems or ticketing platforms.

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- OpenAI API (LLM)
- HTML/CSS (Frontend UI)
- JSON-based Knowledge Base

---

## 📂 Project Structure

```
persona-support-agent/
│
├── server.js
├── personaDetector.js
├── responseGenerator.js
├── kbRetriever.js
├── escalation.js
├── openaiClient.js
├── knowledgeBase.json
├── escalation_logs.json
├── index.html
├── package.json
└── .env
```

---

## ⚙️ Installation & Setup

1. Clone the repository

2. Install dependencies:

```
npm install
```

3. Create a `.env` file:

```
OPENAI_API_KEY=your_openai_api_key
```

4. Start the server:

```
node server.js
```

5. Open in browser:

```
http://localhost:3000/index.html
```

---

## 💬 Example Test Messages

### Technical Expert
- "Why is the API returning a 503 error?"

### Frustrated User
- "This app never works!"
- "This is the worst service ever, I want a refund."

### Business Executive
- "Is this outage impacting enterprise SLA commitments?"
- "What is the estimated resolution time for this issue?"

### Escalation Trigger
- "I want to speak to a human."
- "Connect me to a manager."

---

## 📈 Design Considerations

- LLM-based persona detection enables flexibility without custom model training.
- Modular structure allows easy replacement of LLM provider.
- Escalation logging simulates production-level human handoff.
- System is designed for real-world AI orchestration use cases.

---

## 🔮 Future Improvements

- Vector database for semantic KB retrieval
- CRM integration for real human ticketing
- Conversation memory
- Sentiment scoring dashboard
- Analytics and performance monitoring

---

## 📌 Conclusion

This solution demonstrates applied AI engineering principles including:

- LLM orchestration
- Persona-aware communication
- Context-aware escalation
- Modular backend design
- Frontend integration

The system reflects how modern AI-powered support systems are architected in production environments.

---

