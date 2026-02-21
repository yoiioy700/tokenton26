# TokenTon26 - AI Trading Agent for Solana

## Overview
AI-powered DeFi trading agent for Solana ecosystem. Built for TokenTon26 hackathon.

**Features:**
- ✅ AI market analysis with Groq (Llama 3.3 70B)
- ✅ Automatic trade proposals
- ✅ Jupiter swap integration
- ✅ Portfolio tracking via Helius
- ✅ 15-minute cron heartbeat for market analysis
- ✅ Manual approval/execution flow

## Tech Stack
- **Frontend:** Next.js 15 + Tailwind + shadcn/ui
- **AI:** Groq API (Llama 3.3 70B)
- **Backend:** Next.js API Routes (serverless)
- **Database:** Supabase (PostgreSQL)
- **Blockchain:** Solana via Jupiter API
- **Hosting:** Vercel

## Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/yourusername/tokenton26.git
cd tokenton26
npm install
```

### 2. Environment Setup
```bash
cp .env.example .env.local
```

Edit `.env.local` with your keys:
```env
# Groq API Key (https://console.groq.com)
GROQ_API_KEY=gsk-your-groq-key-here

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-key

# Solana
NEXT_PUBLIC_SOLANA_RPC=https://api.devnet.solana.com
NEXT_PUBLIC_SOLANA_NETWORK=devnet

# Helius (https://helius.xyz)
HELIUS_API_KEY=your-helius-key

# Cron Secret
CRON_SECRET=your-random-secret
```

### 3. Database Setup
1. Create Supabase project
2. Run `supabase/schema.sql` in the SQL Editor

### 4. Run Dev Server
```bash
npm run dev
```

Open http://localhost:3000

## Project Structure

```
tokenton26/
├── app/
│   ├── api/
│   │   ├── analyze/route.ts     # AI market analysis
│   │   ├── propose/route.ts       # Generate trade proposals
│   │   ├── execute/route.ts       # Execute swaps
│   │   └── cron/heartbeat/      # 15-min cron job
│   ├── page.tsx                 # Dashboard
│   └── layout.tsx               # Root layout
├── components/
│   ├── dashboard.tsx            # Main UI
│   └── ui/                      # shadcn components
├── lib/
│   ├── ai.ts                    # Groq integration
│   ├── jupiter.ts               # Jupiter swap API
│   ├── helius.ts                # Portfolio tracking
│   ├── supabase.ts              # Database
│   └── cron-heartbeat.ts        # Cron handler
├── supabase/
│   └── schema.sql               # Database schema
└── vercel.json                  # Cron config
```

## Trade Flow

```
1. Connect Wallet (Phantom)
2. Configure Agent (risk, limits, whitelist)
3. Cron runs every 15 min → AI analyzes market
4. If conditions met → Create trade proposal
5. User reviews in Dashboard
6. Approve → Build Jupiter transaction
7. Sign with wallet
8. Execute swap
9. Save to history
```

## Cron Job

Auto-analyzes market every 15 minutes:
```json
{
  "schedule": "*/15 * * * *"
}
```

Triggers: `GET /api/cron/heartbeat`

## AI Models

**Groq - Llama 3.3 70B:**
- Fast inference (~1000 tokens/sec)
- Cheap ($0.10 per 1M tokens)
- JSON structured output
- Risk assessment + trading signals

## Deployment

### Vercel
```bash
vercel
```

### Environment Variables in Vercel
Set all required vars in Vercel dashboard under Project Settings → Environment Variables.

## Hackathon Deliverables

- ✅ Working MVP
- ✅ GitHub repo
- ✅ Demo video
- ✅ Documentation
- ⚠️ DeAura token launch (next step)

## License
MIT
