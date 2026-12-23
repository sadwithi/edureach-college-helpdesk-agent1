import { GoogleGenerativeAI } from "@google/generative-ai";
import { config } from "../config/langchain.js";

const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "of", "for", "and", "to", "in",
  "on", "with", "our", "at", "by", "from", "or", "that", "this", "it", "be",
  "as", "we", "you", "your", "me", "my", "do", "does", "did", "what", "when",
  "where", "which", "who", "why", "how", "please", "tell", "about", "there",
]);

export function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/b\.tech/g, "btech")
    .replace(/(\d),(\d)/g, "$1$2")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word && !STOP_WORDS.has(word) && (word.length > 1 || /\d/.test(word)));
}

function vectorize(tokens, vocabIndex, idf) {
  const values = new Array(vocabIndex.size).fill(0);
  if (!tokens.length || vocabIndex.size === 0) {
    return values;
  }

  const counts = new Map();
  tokens.forEach((token) => counts.set(token, (counts.get(token) || 0) + 1));

  counts.forEach((count, token) => {
    const index = vocabIndex.get(token);
    if (index === undefined) return;
    values[index] = (count / tokens.length) * idf[index];
  });

  return normalize(values);
}

function normalize(values) {
  const magnitude = Math.sqrt(values.reduce((sum, value) => sum + value * value, 0));
  if (magnitude === 0) return values;
  return values.map((value) => value / magnitude);
}

export function cosineSimilarity(left, right) {
  const length = Math.min(left.length, right.length);
  let dot = 0;
  for (let index = 0; index < length; index += 1) {
    dot += left[index] * right[index];
  }
  return dot;
}

function buildLocalIndex(texts) {
  const documents = texts.map(tokenize);
  const documentFrequency = new Map();

  documents.forEach((tokens) => {
    new Set(tokens).forEach((token) => {
      documentFrequency.set(token, (documentFrequency.get(token) || 0) + 1);
    });
  });

  const vocabulary = [...documentFrequency.keys()];
  const vocabIndex = new Map(vocabulary.map((token, index) => [token, index]));
  const idf = vocabulary.map(
    (token) => Math.log((texts.length + 1) / (documentFrequency.get(token) + 1)) + 1
  );

  return {
    vectors: documents.map((tokens) => vectorize(tokens, vocabIndex, idf)),
    embed(text) {
      return vectorize(tokenize(text), vocabIndex, idf);
    },
  };
}

function createGoogleEmbed(apiKey, modelName) {
  const client = new GoogleGenerativeAI(apiKey);
  const model = client.getGenerativeModel({ model: modelName });

  return async (text) => {
    const result = await model.embedContent(text);
    const values = result.embedding?.values;
    if (!values?.length) {
      throw new Error("Embedding response was empty");
    }
    return normalize(values);
  };
}

export async function createRetriever(texts) {
  const local = buildLocalIndex(texts);

  if (!config.googleApiKey) {
    return { provider: "local", vectors: local.vectors, embed: local.embed };
  }

  try {
    const embed = createGoogleEmbed(config.googleApiKey, config.embeddingModel);
    const vectors = [];
    for (const text of texts) {
      vectors.push(await embed(text));
    }
    return { provider: "google", vectors, embed };
  } catch (error) {
    const reason = error instanceof Error ? error.message : "unknown error";
    console.warn(`Google embeddings unavailable (${reason}). Using local similarity.`);
    return { provider: "local", vectors: local.vectors, embed: local.embed };
  }
}
