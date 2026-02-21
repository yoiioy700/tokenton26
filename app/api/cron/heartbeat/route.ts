import { NextRequest, NextResponse } from "next/server";
import { runHeartbeatAnalysis } from "@/lib/cron-heartbeat";

// This endpoint is called by Vercel Cron or external scheduler every 15 minutes
export async function GET(req: NextRequest) {
  try {
    // Verify cron secret if provided (for security)
    const authHeader = req.headers.get("authorization");
    const cronSecret = process.env.CRON_SECRET;
    
    if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Run the analysis
    await runHeartbeatAnalysis();

    return NextResponse.json({
      success: true,
      message: "Heartbeat analysis completed",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Cron heartbeat failed:", error);
    return NextResponse.json(
      { 
        error: "Heartbeat analysis failed",
        details: (error as Error).message 
      },
      { status: 500 }
    );
  }
}
