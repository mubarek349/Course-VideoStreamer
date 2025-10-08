// lib/chunker.ts
export function chunkText(text: string, maxChars = 1000): string[] {
    const paragraphs = text.split(/\n\s*\n/);
    const chunks: string[] = [];
    let current = "";
  
    for (const para of paragraphs) {
      if ((current + para).length < maxChars) {
        current += para + "\n\n";
      } else {
        chunks.push(current.trim());
        current = para + "\n\n";
      }
    }
    if (current) chunks.push(current.trim());
    return chunks;
  }