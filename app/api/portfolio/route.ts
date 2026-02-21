import { NextRequest, NextResponse } from "next/server";
import { fetchPortfolio } from "@/lib/helius";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const walletAddress = searchParams.get("walletAddress");

    if (!walletAddress) {
      return NextResponse.json(
        { error: "Missing walletAddress parameter" },
        { status: 400 }
      );
    }

    const portfolio = await fetchPortfolio(walletAddress);

    return NextResponse.json({
      success: true,
      portfolio,
    });
  } catch (error) {
    console.error("Portfolio fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch portfolio", details: (error as Error).message },
      { status: 500 }
    );
  }
}
