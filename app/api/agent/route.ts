import { NextRequest, NextResponse } from "next/server";
import { getAgentConfig, createAgentConfig } from "@/lib/supabase";

// GET: Retrieve agent config by wallet address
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

    const agent = await getAgentConfig(walletAddress);

    if (!agent) {
      return NextResponse.json(
        { error: "Agent not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      agent,
    });
  } catch (error) {
    console.error("Get agent error:", error);
    return NextResponse.json(
      { error: "Failed to get agent", details: (error as Error).message },
      { status: 500 }
    );
  }
}

// POST: Create new agent config
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      wallet_address,
      max_trade_amount = 1000000000,
      risk_level = 5,
      whitelist_tokens = [],
      auto_approve = false,
    } = body;

    if (!wallet_address) {
      return NextResponse.json(
        { error: "Missing wallet_address" },
        { status: 400 }
      );
    }

    // Check if agent already exists
    const existing = await getAgentConfig(wallet_address);
    if (existing) {
      return NextResponse.json(
        { error: "Agent already exists", agent: existing },
        { status: 409 }
      );
    }

    // Create agent
    const agent = await createAgentConfig({
      wallet_address,
      max_trade_amount,
      risk_level,
      whitelist_tokens,
      auto_approve,
    });

    if (!agent) {
      return NextResponse.json(
        { error: "Failed to create agent" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      agent,
    }, { status: 201 });
  } catch (error) {
    console.error("Create agent error:", error);
    return NextResponse.json(
      { error: "Failed to create agent", details: (error as Error).message },
      { status: 500 }
    );
  }
}
