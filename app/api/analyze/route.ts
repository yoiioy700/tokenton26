import { NextRequest, NextResponse } from "next/server";
import { analyzeMarket } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { tokenData } = body;

    if (!tokenData) {
      return NextResponse.json(
        { error: "Missing tokenData" },
        { status: 400 }
      );
    }

    const analysis = await analyzeMarket(tokenData);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze market" },
      { status: 500 }
    );
  }
}
