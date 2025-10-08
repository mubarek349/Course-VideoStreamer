// app/api/upload/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Mock implementation - simulate file processing
    const mockChunks = 5;
    
    return NextResponse.json({ 
      status: "ok", 
      chunks: mockChunks,
      message: "File uploaded and processed successfully (mock)"
    });
  } catch (error) {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}