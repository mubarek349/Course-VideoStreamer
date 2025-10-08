// lib/ask.ts
export async function askFromDocs(question: string) {
  // Simple mock response for now
  return `This is a mock response for the question: "${question}". 
  
To get real AI responses, please configure your API keys in the .env file.`;
}