import { searchKnowledge } from "./retrievalService.js";
import { formatResponse } from "../utils/formatter.js";

export async function answerQuestion(message) {
  const chunks = await searchKnowledge(message);
  return formatResponse(chunks);
}
