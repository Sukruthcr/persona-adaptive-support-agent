export function checkEscalation(persona, sentiment, message) {
  const lowerMsg = message.toLowerCase();

  // Explicit human request
  if (
    lowerMsg.includes("human") ||
    lowerMsg.includes("manager") ||
    lowerMsg.includes("agent")
  ) {
    return true;
  }

  // Strong frustration keywords
  const strongNegativeWords = [
    "worst",
    "terrible",
    "refund",
    "lawsuit",
    "cancel",
    "fraud",
    "angry"
  ];

  const containsStrongNegative = strongNegativeWords.some(word =>
    lowerMsg.includes(word)
  );

  if (persona === "frustrated_user" && sentiment === "negative" && containsStrongNegative) {
    return true;
  }

  return false;
}