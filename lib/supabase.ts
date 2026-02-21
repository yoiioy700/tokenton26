import { createClient } from "@supabase/supabase-js";

// Lazy initialization - only create client when needed
let _supabase: ReturnType<typeof createClient> | null = null;

function getSupabase() {
  if (!_supabase) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    if (!supabaseUrl || !supabaseKey || supabaseUrl.includes("localhost")) {
      console.warn("Supabase not configured - using mock mode");
      // Return mock client for build/dev
      return createClient("https://placeholder.supabase.co", "placeholder-key");
    }
    
    _supabase = createClient(supabaseUrl, supabaseKey);
  }
  return _supabase;
}

export const supabase = new Proxy({} as ReturnType<typeof createClient>, {
  get(target, prop) {
    return getSupabase()[prop as keyof typeof target];
  }
});

export interface AgentConfig {
  id: string;
  wallet_address: string;
  max_trade_amount: number;
  risk_level: number;
  whitelist_tokens: string[];
  auto_approve: boolean;
  created_at: string;
}

export interface TradeProposal {
  id: string;
  agent_id: string;
  token_in: string;
  token_out: string;
  amount: number;
  expected_output: number;
  confidence_score: number;
  status: "pending" | "approved" | "rejected" | "executed";
  tx_hash?: string;
  created_at: string;
  updated_at: string;
}

export interface TradeHistory {
  id: string;
  proposal_id: string;
  token_in: string;
  token_out: string;
  amount_in: number;
  amount_out: number;
  tx_hash: string;
  status: "success" | "failed";
  executed_at: string;
}

// Database functions
export async function getAgentConfig(
  walletAddress: string
): Promise<AgentConfig | null> {
  try {
    const { data, error } = await getSupabase()
      .from("agents")
      .select("*")
      .eq("wallet_address", walletAddress)
      .single();

    if (error) {
      console.error("Error fetching agent config:", error);
      return null;
    }

    return data;
  } catch (e) {
    console.error("Supabase error:", e);
    return null;
  }
}

export async function createAgentConfig(
  config: Omit<AgentConfig, "id" | "created_at">
): Promise<AgentConfig | null> {
  try {
    const { data, error } = await getSupabase()
      .from("agents")
      .insert([config])
      .select()
      .single();

    if (error) {
      console.error("Error creating agent config:", error);
      return null;
    }

    return data;
  } catch (e) {
    console.error("Supabase error:", e);
    return null;
  }
}

export async function createTradeProposal(
  proposal: Omit<TradeProposal, "id" | "created_at" | "updated_at">
): Promise<TradeProposal | null> {
  try {
    const { data, error } = await getSupabase()
      .from("trade_proposals")
      .insert([proposal])
      .select()
      .single();

    if (error) {
      console.error("Error creating trade proposal:", error);
      return null;
    }

    return data;
  } catch (e) {
    console.error("Supabase error:", e);
    return null;
  }
}

export async function updateTradeProposal(
  id: string,
  updates: Partial<TradeProposal>
): Promise<void> {
  try {
    const { error } = await getSupabase()
      .from("trade_proposals")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", id);

    if (error) {
      console.error("Error updating trade proposal:", error);
    }
  } catch (e) {
    console.error("Supabase error:", e);
  }
}

export async function getPendingProposals(
  agentId: string
): Promise<TradeProposal[]> {
  try {
    const { data, error } = await getSupabase()
      .from("trade_proposals")
      .select("*")
      .eq("agent_id", agentId)
      .eq("status", "pending")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching pending proposals:", error);
      return [];
    }

    return data || [];
  } catch (e) {
    console.error("Supabase error:", e);
    return [];
  }
}

export async function getTradeHistory(
  agentId: string,
  limit: number = 50
): Promise<TradeHistory[]> {
  try {
    const { data, error } = await getSupabase()
      .from("trade_history")
      .select("*")
      .eq("agent_id", agentId)
      .order("executed_at", { ascending: false })
      .limit(limit);

    if (error) {
      console.error("Error fetching trade history:", error);
      return [];
    }

    return data || [];
  } catch (e) {
    console.error("Supabase error:", e);
    return [];
  }
}

export async function createTradeHistory(
  history: Omit<TradeHistory, "id" | "executed_at">
): Promise<TradeHistory | null> {
  try {
    const { data, error } = await getSupabase()
      .from("trade_history")
      .insert([{ ...history, executed_at: new Date().toISOString() }])
      .select()
      .single();

    if (error) {
      console.error("Error creating trade history:", error);
      return null;
    }

    return data;
  } catch (e) {
    console.error("Supabase error:", e);
    return null;
  }
}
