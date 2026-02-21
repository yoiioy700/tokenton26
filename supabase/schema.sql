-- Simplified Supabase Schema for TokenTon26
-- Run this in Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Agents table (agent configuration)
CREATE TABLE agents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  wallet_address TEXT NOT NULL UNIQUE,
  max_trade_amount BIGINT NOT NULL DEFAULT 1000000000,
  risk_level INTEGER NOT NULL DEFAULT 5 CHECK (risk_level BETWEEN 1 AND 10),
  whitelist_tokens TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  auto_approve BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Trade proposals table
CREATE TABLE trade_proposals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  agent_id UUID NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
  token_in TEXT NOT NULL,
  token_out TEXT NOT NULL,
  amount BIGINT NOT NULL,
  expected_output BIGINT NOT NULL,
  confidence_score INTEGER NOT NULL CHECK (confidence_score BETWEEN 0 AND 100),
  ai_reasoning TEXT,
  status TEXT NOT NULL CHECK (status IN ('pending', 'approved', 'rejected', 'executed')),
  tx_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Trade history table
CREATE TABLE trade_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  proposal_id UUID REFERENCES trade_proposals(id) ON DELETE SET NULL,
  token_in TEXT NOT NULL,
  token_out TEXT NOT NULL,
  amount_in BIGINT NOT NULL,
  amount_out BIGINT NOT NULL,
  tx_hash TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('success', 'failed')),
  executed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Activity log
CREATE TABLE activity_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  agent_id UUID NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  details JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for faster queries
CREATE INDEX idx_proposals_agent ON trade_proposals(agent_id);
CREATE INDEX idx_proposals_status ON trade_proposals(status);
CREATE INDEX idx_history_proposal ON trade_history(proposal_id);

-- Function for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for auto-updating timestamps
CREATE TRIGGER update_agents_updated_at 
  BEFORE UPDATE ON agents 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_proposals_updated_at 
  BEFORE UPDATE ON trade_proposals 
  FOR EACH ROW 
  EXECUTE FUNCTION update_updated_at_column();

-- Enable RLS
ALTER TABLE agents ENABLE ROW LEVEL SECURITY;
ALTER TABLE trade_proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE trade_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_log ENABLE ROW LEVEL SECURITY;

-- Simple RLS policies (allow all for dev)
CREATE POLICY "allow_all" ON agents FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all" ON trade_proposals FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all" ON trade_history FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "allow_all" ON activity_log FOR ALL USING (true) WITH CHECK (true);

-- Test data
INSERT INTO agents (wallet_address, max_trade_amount, risk_level, whitelist_tokens, auto_approve)
VALUES (
  '7d...sample_wallet',
  1000000000,
  5,
  ARRAY[
    'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
    'So11111111111111111111111111111111111111112',
    'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263'
  ],
  false
);
