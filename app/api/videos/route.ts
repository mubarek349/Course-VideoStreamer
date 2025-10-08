import { NextResponse } from "next/server";
import prisma from "../../../lib/db";

export async function GET() {
  try {
    const chapters = await prisma.chapter.findMany({
      include: {
        course: true,
      },
      orderBy: {
        position: 'asc',
      },
    });

    return NextResponse.json({ videos: chapters });
  } catch (error) {
    console.error("Error fetching videos:", error);
    return NextResponse.json({ error: "Failed to fetch videos" }, { status: 500 });
  }
}