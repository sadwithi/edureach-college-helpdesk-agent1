import app from "./app.js";
import { config } from "./config/langchain.js";
import { warmKnowledgeBase } from "./services/retrievalService.js";

await warmKnowledgeBase();

app.listen(config.port, () => {
  console.log(`College Help Desk API listening on http://localhost:${config.port}`);
});
