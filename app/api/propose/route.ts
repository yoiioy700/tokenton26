import { NextRequest, NextResponse } from "next/server";
import { generateTradeProposal } from "@/lib/ai";
import { getAgentConfig, createTradeProposal } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { walletAddress, marketData } = body;

    if (!walletAddress) {
      return NextResponse.json(
        { error: "Missing walletAddress" },
        { status: 400 }
      );
    }

    // Get agent config
    const agentConfig = await getAgentConfig(walletAddress);

    if (!agentConfig) {
      return NextResponse.json(
        { error: "Agent config not found" },
        { status: 404 }
      );
    }

    // Mock user balance (in real implementation, fetch from RPC)
    const userBalance = 1000 * 1000000; // 1000 USDC in lamports

    // Generate proposal
    const proposal = await generateTradeProposal(
      userBalance,
      {
        maxTradeAmount: agentConfig.max_trade_amount,
        riskLevel: agentConfig.risk_level,
        whitelist: agentConfig.whitelist_tokens,
      },
      marketData
    );

    // Save to database
    const savedProposal = await createTradeProposal({
      agent_id: agentConfig.id,
      token_in: proposal.tokenIn,
      token_out: proposal.tokenOut,
      amount: proposal.amount,
      expected_output: proposal.expectedOutput,
      confidence_score: proposal.confidence,
      status: agentConfig.auto_approve ? "approved" : "pending",
    });

    return NextResponse.json({
      proposal: savedProposal,
      aiReasoning: proposal.reasoning,
    });
  } catch (error) {
    console.error("Proposal error:", error);
    return NextResponse.json(
      { error: "Failed to generate proposal" },
      { status: 500 }
    );
  }
}
