import knowledgeBase from "../data/knowledgeBase.json" with { type: "json" };
import { config } from "../config/langchain.js";
import { cosineSimilarity, createRetriever } from "./embeddingService.js";

let embedQuery = null;
let indexedChunks = [];

export async function warmKnowledgeBase() {
  const retriever = await createRetriever(knowledgeBase.map((chunk) => chunk.text));
  embedQuery = retriever.embed;
  indexedChunks = knowledgeBase.map((chunk, index) => ({
    ...chunk,
    vector: retriever.vectors[index],
  }));
  console.log(`Knowledge base ready (${indexedChunks.length} chunks, ${retriever.provider} embeddings).`);
}

export async function searchKnowledge(query) {
  if (!embedQuery) {
    throw new Error("Knowledge base is not ready");
  }

  const queryVector = await embedQuery(query);

  return indexedChunks
    .map((chunk) => ({
      id: chunk.id,
      type: chunk.type,
      text: chunk.text,
      score: cosineSimilarity(queryVector, chunk.vector),
    }))
    .filter((chunk) => chunk.score >= config.minScore)
    .sort((left, right) => right.score - left.score)
    .slice(0, config.topK);
}
