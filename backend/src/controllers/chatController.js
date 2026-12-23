import { answerQuestion } from "../services/ragService.js";

const MAX_MESSAGE_LENGTH = 500;

export async function handleChat(req, res) {
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

  if (!message) {
    return res.status(400).json({ error: "Please enter a question." });
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({
      error: "Please keep your question under 500 characters.",
    });
  }

  try {
    const reply = await answerQuestion(message);
    return res.json({ reply });
  } catch (error) {
    console.error("Chat request failed:", error);
    return res.status(500).json({
      error: "Something went wrong while searching the knowledge base. Please try again.",
    });
  }
}
