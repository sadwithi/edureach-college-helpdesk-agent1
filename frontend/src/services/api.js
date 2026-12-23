import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  timeout: 30000,
  headers: { "Content-Type": "application/json" },
});

const UNREACHABLE =
  "I could not reach the help desk right now. Please try again in a moment.";

export async function askHelpDesk(message) {
  try {
    const response = await client.post("/api/chat", { message });

    const reply = response.data?.reply;

    if (typeof reply !== "string" || !reply.trim()) {
      throw new Error("The help desk did not return an answer. Please try again.");
    }

    return reply;
  } catch (error) {
    const serverMessage = error.response?.data?.error;

    if (typeof serverMessage === "string" && serverMessage.trim()) {
      throw new Error(serverMessage);
    }

    if (error.message && !error.response && error.message.includes("did not return")) {
      throw error;
    }

    throw new Error(UNREACHABLE);
  }
}