const HELIUS_API_URL = "https://mainnet.helius-rpc.com";

export interface TokenAccount {
  mint: string;
  amount: number;
  decimals: number;
  symbol?: string;
  usdValue?: number;
}

export interface Portfolio {
  totalUsdValue: number;
  solBalance: number;
  tokens: TokenAccount[];
}

export async function fetchPortfolio(walletAddress: string): Promise<Portfolio> {
  const apiKey = process.env.HELIUS_API_KEY;
  
  const response = await fetch(`${HELIUS_API_URL}/?api-key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "getAssetsByOwner",
      params: {
        ownerAddress: walletAddress,
        displayOptions: {
          showFungible: true,
          showNativeBalance: true,
        },
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Helius API error: ${response.statusText}`);
  }

  const data = await response.json();

  // Parse native SOL balance
  const solBalance = data.result?.nativeBalance?.lamports 
    ? data.result.nativeBalance.lamports / 1e9 
    : 0;

  // Parse token accounts
  const tokens: TokenAccount[] = [];
  
  if (data.result?.items) {
    for (const item of data.result.items) {
      if (item.interface === "FungibleToken" || item.interface === "FungibleAsset") {
        tokens.push({
          mint: item.id,
          amount: item.token_info?.balance || 0,
          decimals: item.token_info?.decimals || 0,
          symbol: item.token_info?.symbol || "UNKNOWN",
          usdValue: item.token_info?.price_info?.total_price || 0,
        });
      }
    }
  }

  // Calculate total USD value
  const totalUsdValue = tokens.reduce((sum, token) => sum + (token.usdValue || 0), 0) + 
    (data.result?.nativeBalance?.price_per_sol * solBalance || 0);

  return {
    totalUsdValue,
    solBalance,
    tokens,
  };
}

export async function fetchTokenPrice(mintAddress: string): Promise<number> {
  const apiKey = process.env.HELIUS_API_KEY;
  
  const response = await fetch(`${HELIUS_API_URL}/?api-key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "getAsset",
      params: {
        id: mintAddress,
        displayOptions: {
          showFungible: true,
        },
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`Helius API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.result?.token_info?.price_info?.price_per_token || 0;
}

// Simple caching
const priceCache: Map<string, { price: number; timestamp: number }> = new Map();
const CACHE_TTL = 60000; // 1 minute

export async function getCachedTokenPrice(mintAddress: string): Promise<number> {
  const cached = priceCache.get(mintAddress);
  
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.price;
  }

  const price = await fetchTokenPrice(mintAddress);
  priceCache.set(mintAddress, { price, timestamp: Date.now() });
  return price;
}
