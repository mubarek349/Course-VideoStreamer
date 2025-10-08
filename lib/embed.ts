// lib/embed.ts
export let memoryStore: { embedding: number[]; text: string }[] = [];

export async function embedAndStore(chunks: string[]) {
  // Mock implementation - store chunks without embeddings
  memoryStore = chunks.map(text => ({
    embedding: [],
    text: text,
  }));
}