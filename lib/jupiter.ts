const JUPITER_API = "https://quote-api.jup.ag/v6";

export interface JupiterRoute {
  inputMint: string;
  outputMint: string;
  inAmount: string;
  outAmount: string;
  otherAmountThreshold: string;
  swapMode: string;
  slippageBps: number;
  priceImpactPct: number;
  routePlan: Array<{
    swapInfo: {
      ammKey: string;
      label: string;
      inputMint: string;
      outputMint: string;
      inAmount: string;
      outAmount: string;
      feeAmount: string;
      feeMint: string;
    };
    percent: number;
  }>;
}

export async function getJupiterQuote(
  inputMint: string,
  outputMint: string,
  amount: number,
  slippageBps: number = 50
): Promise<JupiterRoute> {
  const url = new URL(`${JUPITER_API}/quote`);
  url.searchParams.append("inputMint", inputMint);
  url.searchParams.append("outputMint", outputMint);
  url.searchParams.append("amount", amount.toString());
  url.searchParams.append("slippageBps", slippageBps.toString());
  url.searchParams.append("onlyDirectRoutes", "false");
  url.searchParams.append("asLegacyTransaction", "false");

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Jupiter API error: ${response.statusText}`);
  }

  return response.json();
}

export async function getSwapTransaction(
  route: JupiterRoute,
  userPublicKey: string,
  wrapUnwrapSOL: boolean = true
): Promise<{ swapTransaction: string; lastValidBlockHeight: number }> {
  const response = await fetch(`${JUPITER_API}/swap`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userPublicKey,
      route,
      wrapUnwrapSOL,
    }),
  });

  if (!response.ok) {
    throw new Error(`Swap transaction error: ${response.statusText}`);
  }

  return response.json();
}

// Token list
export const WHITELISTED_TOKENS = [
  {
    address: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
    symbol: "USDC",
    decimals: 6,
    name: "USD Coin",
  },
  {
    address: "So11111111111111111111111111111111111111112",
    symbol: "SOL",
    decimals: 9,
    name: "Wrapped SOL",
  },
  {
    address: "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
    symbol: "BONK",
    decimals: 5,
    name: "Bonk",
  },
];

export function getTokenBySymbol(symbol: string) {
  return WHITELISTED_TOKENS.find(
    (t) => t.symbol.toLowerCase() === symbol.toLowerCase()
  );
}

export function getTokenByAddress(address: string) {
  return WHITELISTED_TOKENS.find(
    (t) => t.address.toLowerCase() === address.toLowerCase()
  );
}
