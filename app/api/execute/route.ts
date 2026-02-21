import { NextRequest, NextResponse } from "next/server";
import { Connection, VersionedTransaction } from "@solana/web3.js";
import { getSwapTransaction, getJupiterQuote } from "@/lib/jupiter";
import { updateTradeProposal, createTradeHistory, supabase, TradeProposal } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { proposalId, signedTransaction } = body;

    if (!proposalId || !signedTransaction) {
      return NextResponse.json(
        { error: "Missing proposalId or signedTransaction" },
        { status: 400 }
      );
    }

    // Get proposal details first
    const { data: rawProposal, error: fetchError } = await supabase
      .from("trade_proposals")
      .select("*")
      .eq("id", proposalId)
      .single();

    if (fetchError || !rawProposal) {
      return NextResponse.json(
        { error: "Proposal not found" },
        { status: 404 }
      );
    }

    const proposal = rawProposal as TradeProposal;

    // Connect to Solana
    const connection = new Connection(
      process.env.NEXT_PUBLIC_SOLANA_RPC || "https://api.devnet.solana.com"
    );

    // Deserialize and send transaction
    const transactionBuffer = Buffer.from(signedTransaction, "base64");
    const transaction = VersionedTransaction.deserialize(transactionBuffer);
    
    // Send transaction
    const signature = await connection.sendTransaction(transaction);
    
    // Wait for confirmation
    const confirmation = await connection.confirmTransaction(signature, "confirmed");

    if (confirmation.value.err) {
      throw new Error(`Transaction failed: ${confirmation.value.err}`);
    }

    // Update proposal status
    await updateTradeProposal(proposalId, {
      status: "executed",
      tx_hash: signature,
    });

    // Create trade history entry
    await createTradeHistory({
      proposal_id: proposalId,
      token_in: proposal.token_in,
      token_out: proposal.token_out,
      amount_in: proposal.amount,
      amount_out: proposal.expected_output,
      tx_hash: signature,
      status: "success",
    });

    return NextResponse.json({
      success: true,
      signature,
      message: "Trade executed successfully",
    });
  } catch (error) {
    console.error("Execute trade error:", error);
    return NextResponse.json(
      { error: "Failed to execute trade", details: (error as Error).message },
      { status: 500 }
    );
  }
}
