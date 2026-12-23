import dotenv from "dotenv";

dotenv.config();

function readNumber(name, fallback) {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

export const config = {
  port: readNumber("PORT", 5000),
  googleApiKey: process.env.GOOGLE_API_KEY || "",
  embeddingModel: process.env.EMBEDDING_MODEL || "text-embedding-004",
  topK: readNumber("TOP_K", 3),
  minScore: readNumber("MIN_SCORE", 0.18),
};
