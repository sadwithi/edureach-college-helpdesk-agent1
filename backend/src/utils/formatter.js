const FALLBACK =
  "I could not find that in the college knowledge base. Try asking about courses, admissions, fees, or placements.";

export function formatResponse(chunks) {
  if (!chunks.length) {
    return FALLBACK;
  }

  return chunks.map((chunk) => `• ${chunk.text}`).join("\n");
}
