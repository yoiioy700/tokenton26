// Using Groq for faster, cheaper inference
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_BASE_URL = "https://api.groq.com/openai/v1";

export async function groqChatCompletion(messages: any[], model: string = "llama-3.3-70b-versatile") {
  if (!GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY not set in environment variables");
  }

  const response = await fetch(`${GROQ_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${GROQ_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages,
      response_format: { type: "json_object" },
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    throw new Error(`Groq API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export interface MarketAnalysis {
  token: string;
  sentiment: "bullish" | "bearish" | "neutral";
  confidence: number;
  reasoning: string;
  suggestedAction: "buy" | "sell" | "hold";
  riskLevel: number;
}

export async function analyzeMarket(
  tokenData: {
    price: number;
    volume24h: number;
    liquidity: number;
    priceChange24h: number;
  }
): Promise<MarketAnalysis> {
  const prompt = `
Analyze this token data and provide trading insights:
- Current Price: $${tokenData.price}
- 24h Volume: $${tokenData.volume24h.toLocaleString()}
- Liquidity: $${tokenData.liquidity.toLocaleString()}
- 24h Price Change: ${tokenData.priceChange24h}%

Provide a JSON response with:
- sentiment: bullish | bearish | neutral
- confidence: 0-100
- reasoning: brief analysis
- suggestedAction: buy | sell | hold
- riskLevel: 1-10
`;

  const response = await groqChatCompletion([
    {
      role: "system",
      content:
        "You are an expert DeFi trading analyst. Provide concise, data-driven insights.",
    },
    { role: "user", content: prompt },
  ], "llama-3.3-70b-versatile");

  const analysis = JSON.parse(response.choices[0].message.content || "{}");

  return {
    token: "SOL",
    sentiment: analysis.sentiment,
    confidence: analysis.confidence,
    reasoning: analysis.reasoning,
    suggestedAction: analysis.suggestedAction,
    riskLevel: analysis.riskLevel,
  };
}

export async function generateTradeProposal(
  userBalance: number,
  agentConfig: {
    maxTradeAmount: number;
    riskLevel: number;
    whitelist: string[];
  },
  marketData: any
): Promise<{
  tokenIn: string;
  tokenOut: string;
  amount: number;
  expectedOutput: number;
  confidence: number;
  reasoning: string;
}> {
  const prompt = `
Generate a trade proposal based on:
- User Balance: ${userBalance} USDC
- Max Trade Amount: ${agentConfig.maxTradeAmount} USDC
- Risk Level: ${agentConfig.riskLevel}/10
- Whitelisted Tokens: ${agentConfig.whitelist.join(", ")}

Market Data: ${JSON.stringify(marketData)}

Provide a JSON response with:
- tokenIn: input token address
- tokenOut: output token address
- amount: trade amount in USDC
- expectedOutput: expected tokens out
- confidence: 0-100
- reasoning: why this trade
`;

  const response = await groqChatCompletion([
    {
      role: "system",
      content:
        "Generate conservative, safe trade proposals based on user constraints. Prioritize risk management over profit.",
    },
    { role: "user", content: prompt },
  ], "llama-3.3-70b-versatile");

  return JSON.parse(response.choices[0].message.content || "{}");
}
