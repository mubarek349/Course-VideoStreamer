// lib/query.ts
import { cosineSimilarity } from "./similarity";
import { memoryStore } from "./embed";
import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function getRelevantChunks(query: string, topK = 5) {
  const queryEmbedding = await openai.embeddings.create({
    model: "text-embedding-3-large",
    input: [query],
  });

  const scored = memoryStore.map(chunk => ({
    text: chunk.text,
    score: cosineSimilarity(queryEmbedding.data[0].embedding, chunk.embedding),
  }));

  return scored.sort((a, b) => b.score - a.score).slice(0, topK);
}