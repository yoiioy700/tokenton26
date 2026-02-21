# TokenTon26 Architecture

## Overview
AI-powered DeFi trading agent for Solana ecosystem. Built for TokenTon26 hackathon.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         FRONTEND                             │
│                     (Next.js + Vercel)                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │  Dashboard  │  │ Trade UI    │  │ Agent Config Panel  │  │
│  │  (Portfolio)│  │ (Approve)   │  │ (Settings)          │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                      BACKEND API                             │
│                   (Next.js API Routes)                      │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │  Auth       │  │  Strategy   │  │  Transaction        │  │
│  │  (Wallet)   │  │  Engine     │  │  Builder            │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└──────────┬────────────────────┬──────────────┬───────────────┘
           │                    │              │
           ▼                    ▼              ▼
┌──────────────────┐  ┌────────────────┐  ┌─────────────────┐
│   AI ENGINE      │  │  DATA SOURCES  │  │  SOLANA        │
│  (OpenAI GPT-4)  │  │                │  │  INTEGRATION   │
│                  │  │ • Jupiter API  │  │                │
│ • Analysis       │  │ • Helius RPC   │  │ • Smart Contract│
│ • Prediction     │  │ • Birdeye      │  │ • Wallet Adapter│
│ • Risk Assessment│  │ • Supabase     │  │ • Transaction   │
└──────────────────┘  └────────────────┘  └─────────────────┘
```

## Key Design Decisions

### 1. No Custom Smart Contract
- **Rationale**: Save 3-4 development days, reduce risk
- **Alternative**: Use Jupiter API directly with security layers
- **Safety**: Whitelist tokens, max limits, manual approval

### 2. Next.js Full Stack
- **Frontend**: Next.js App Router, Tailwind, shadcn/ui
- **Backend**: Next.js API Routes (serverless)
- **Benefit**: Single codebase, easier deployment

### 3. AI-Driven Decisions
- **Model**: GPT-4 Turbo for analysis
- **Function Calling**: Structured trade proposals
- **Risk Scoring**: 1-10 scale with confidence metrics

### 4. Data Flow

```
User Wallet → Connect → Agent Config → AI Analysis → Trade Proposal → Approval → Jupiter Swap → Execution

Cron/Heartbeat: Every 15 min → Market Analysis → Proposal (if conditions met) → Store & Notify
```

## Database Schema

See `supabase/schema.sql` for full schema.

Key tables:
- `agents`: Agent configuration per wallet
- `trade_proposals`: AI-generated proposals awaiting approval
- `trade_history`: Executed trades
- `market_data`: Cached price data

## Tech Stack

| Category | Technology |
|----------|------------|
| Frontend | Next.js 14, Tailwind, shadcn/ui |
| Backend | Next.js API Routes (serverless) |
| AI | OpenAI GPT-4 Turbo |
| Solana | @solana/web3.js, Jupiter API |
| Database | Supabase (PostgreSQL) |
| Auth | Wallet Adapter (Phantom) |
| Hosting | Vercel |

## API Integration

### Jupiter API
```javascript
GET /v6/quote?inputMint=...&outputMint=...&amount=...
POST /v6/swap { userPublicKey, route }
```

### OpenAI
```javascript
POST /v1/chat/completions
  - Model: gpt-4-turbo-preview
  - Function calling for structured output
  - JSON response format
```

### Supabase
```javascript
- Realtime subscriptions for proposals
- RLS for wallet-based access control
- Edge functions for serverless compute
```

## Security Considerations

### Trade Safety
- ✅ Whitelist tokens only (USDC, SOL, BONK)
- ✅ Max trade limit (configurable)
- ✅ Manual approval default (auto optional)
- ✅ Confidence threshold before proposing
- ✅ Risk level checks (1-10 scale)

### API Security
- ✅ Wallet signature verification
- ✅ Rate limiting per wallet
- ✅ No private keys in frontend
- ✅ Server-side transaction signing

### Data Privacy
- ✅ RLS policies per wallet
- ✅ No PII stored
- ✅ Transaction hashes only (not amounts in clear)

## Performance Optimizations

1. **Caching**: Market data cached in Supabase (15min TTL)
2. **Lazy Loading**: Components load on demand
3. **Pagination**: Trade history paginated
4. **Realtime**: WebSocket for instant proposal notifications

## Scalability

- **Vercel**: Auto-scaling serverless
- **Supabase**: PostgreSQL with connection pooling
- **Helius**: Managed RPC (no rate limit issues)
- **Jupiter**: Enterprise API for production

## Trade Execution Flow

```
1. Cron triggers every 15min
2. Fetch market data (cached if recent)
3. AI analyzes: price, volume, sentiment
4. Generate proposal (if conditions met)
5. Save to Supabase (pending status)
6. Realtime notification to frontend
7. User approves/rejects
8. If approved: Build Jupiter transaction
9. User signs with wallet
10. Execute on Solana
11. Save result to trade_history
```

## Future Enhancements

- [ ] Multi-token portfolios
- [ ] Social/copy trading
- [ ] Advanced risk models (VaR)
- [ ] ML model training on trade history
- [ ] Mobile app (React Native)
- [ ] Telegram bot integration
- [ ] DeFi yield farming integration

## References

- [Jupiter API Docs](https://station.jup.ag/)
- [OpenAI API](https://platform.openai.com/docs/)
- [Supabase Docs](https://supabase.com/docs)
- [Solana Web3.js](https://solana-labs.github.io/solana-web3.js/)
