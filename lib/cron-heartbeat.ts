import { createClient } from "@supabase/supabase-js";
import { groqChatCompletion } from "@/lib/ai";
import { getJupiterQuote, WHITELISTED_TOKENS } from "@/lib/jupiter";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

interface MarketData {
  token: string;
  price: number;
  volume24h: number;
  liquidity: number;
  priceChange24h: number;
}

async function fetchMarketData(tokenMint: string): Promise<MarketData> {
  // This would normally fetch from an API like Birdeye or CoinGecko
  // For now, using mock data
  return {
    token: tokenMint,
    price: Math.random() * 100,
    volume24h: Math.random() * 1000000,
    liquidity: Math.random() * 500000,
    priceChange24h: (Math.random() - 0.5) * 20,
  };
}

async function analyzeToken(agentId: string, tokenMint: string) {
  const marketData = await fetchMarketData(tokenMint);
  
  const prompt = `
Analyze this Solana token for trading:
Token: ${tokenMint}
Price: $${marketData.price.toFixed(4)}
24h Volume: $${marketData.volume24h.toFixed(0)}
Liquidity: $${marketData.liquidity.toFixed(0)}
24h Change: ${marketData.priceChange24h.toFixed(2)}%

Provide JSON response:
- sentiment: bullish | bearish | neutral
- confidence: 0-100
- suggestedAction: buy | sell | hold
- riskLevel: 1-10
- reasoning: brief analysis
`;

  const response = await groqChatCompletion([
    { role: "system", content: "You are a DeFi trading analyst." },
    { role: "user", content: prompt },
  ]);

  const analysis = JSON.parse(response.choices[0].message.content || "{}");

  // Check if should propose trade
  if (analysis.confidence >= 70 && analysis.suggestedAction === "buy") {
    // Get agent config
    const { data: agent } = await supabase
      .from("agents")
      .select("*")
      .eq("id", agentId)
      .single();

    if (!agent) return null;

    // Generate trade proposal
    const usdcMint = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
    const tradeAmount = Math.min(
      agent.max_trade_amount,
      agent.max_trade_amount * (analysis.confidence / 100)
    );

    // Get Jupiter quote
    try {
      const quote = await getJupiterQuote(
        usdcMint,
        tokenMint,
        tradeAmount
      );

      // Create proposal
      const proposal = {
        agent_id: agentId,
        token_in: usdcMint,
        token_out: tokenMint,
        amount: tradeAmount,
        expected_output: parseInt(quote.outAmount),
        confidence_score: analysis.confidence,
        ai_reasoning: analysis.reasoning,
        status: agent.auto_approve ? "approved" : "pending",
      };

      const { data: savedProposal } = await supabase
        .from("trade_proposals")
        .insert([proposal])
        .select()
        .single();

      // Log activity
      await supabase.from("activity_log").insert([{
        agent_id: agentId,
        action: "auto_analysis",
        details: {
          token: tokenMint,
          sentiment: analysis.sentiment,
          confidence: analysis.confidence,
          proposal_created: !!savedProposal,
        },
      }]);

      return savedProposal;
    } catch (error) {
      console.error("Jupiter quote failed:", error);
      return null;
    }
  }

  return null;
}

export async function runHeartbeatAnalysis() {
  console.log("🤖 Running heartbeat analysis...", new Date().toISOString());

  try {
    // Get all active agents
    const { data: agents, error } = await supabase
      .from("agents")
      .select("*")
      .eq("is_active", true);

    if (error) {
      console.error("Failed to fetch agents:", error);
      return;
    }

    if (!agents || agents.length === 0) {
      console.log("No active agents found");
      return;
    }

    for (const agent of agents) {
      console.log(`Analyzing for agent: ${agent.wallet_address}`);

      // Analyze each whitelisted token
      for (const token of agent.whitelist_tokens) {
        try {
          const proposal = await analyzeToken(agent.id, token);
          
          if (proposal) {
            console.log(`✅ Created proposal for ${token}:`, proposal.id);
          }
        } catch (err) {
          console.error(`Failed to analyze ${token}:`, err);
        }

        // Small delay between tokens
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }

    console.log("✅ Heartbeat analysis complete");
  } catch (error) {
    console.error("Heartbeat analysis failed:", error);
  }
}

// If run directly (cron job)
if (require.main === module) {
  runHeartbeatAnalysis();
}
