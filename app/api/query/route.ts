// app/api/query/route.ts
import { NextResponse } from "next/server";
import { askFromDocs } from "@/lib/ask";

export async function POST(req: Request) {
  const { question } = await req.json();
  const answer = await askFromDocs(question);
  return NextResponse.json({ answer });
}