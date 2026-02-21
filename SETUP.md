# TokenTon26 Setup Guide

## Prerequisites

- Node.js 18+
- npm or yarn
- Git
- Wallet (Phantom recommended)

## Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/tokenton26.git
cd tokenton26
npm install
```

### 2. Environment Setup

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your keys:

```env
# OpenAI (get from https://platform.openai.com)
OPENAI_API_KEY=sk-your-key-here

# Supabase (create project at https://supabase.com)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Solana (devnet for testing)
NEXT_PUBLIC_SOLANA_RPC=https://api.devnet.solana.com
NEXT_PUBLIC_SOLANA_NETWORK=devnet

# Jupiter (public API, no key needed)
JUPITER_API_URL=https://quote-api.jup.ag/v6

# Helius (optional, get from https://helius.xyz)
HELIUS_API_KEY=your-helius-key
```

### 3. Database Setup

1. Create Supabase project
2. Go to SQL Editor
3. Copy contents of `supabase/schema.sql`
4. Run the SQL
5. Your database is ready!

### 4. Run Dev Server

```bash
npm run dev
```

Open http://localhost:3000

### 5. Wallet Setup

1. Install Phantom wallet
2. Switch to Devnet
3. Get free SOL from https://faucet.solana.com/
4. Connect wallet in the app

## Configuration

### Agent Settings

- **Risk Level**: 1-10 (recommend 5 for start)
- **Max Trade**: In USDC (e.g., 1000000000 = 1000 USDC)
- **Auto-approve**: false (manual approval recommended)
- **Whitelist**: USDC, SOL, BONK (configurable)

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy!

```bash
# Or use Vercel CLI
vercel
```

### Manual Build

```bash
npm run build
```

## Testing

### Test Wallet
```
Address: Your devnet wallet
Network: Devnet
Balance: Get from faucet
```

### Test Flow
1. Connect wallet
2. Configure agent (risk, max trade)
3. Trigger manual analysis
4. Review AI proposal
5. Approve/ reject
6. If approved: sign transaction
7. Check history

## Troubleshooting

### "Cannot connect to wallet"
- Make sure Phantom is installed
- Check it's set to Devnet
- Refresh page

### "API error"
- Check .env.local is configured
- Verify OpenAI key has credit
- Check Supabase URL is correct

### "Trade failed"
- Check wallet has SOL for gas
- Verify token addresses are correct
- Check Jupiter API is available

## Project Structure

```
tokenton26/
├── app/                  # Next.js app
│   ├── page.tsx         # Dashboard
│   └── api/             # API routes
├── components/           # React components
│   ├── ui/              # shadcn components
│   └── dashboard.tsx    # Main dashboard
├── lib/                 # Utilities
│   ├── ai.ts            # OpenAI integration
│   ├── jupiter.ts       # Jupiter API
│   └── supabase.ts      # Database
├── supabase/            # Database schema
│   └── schema.sql
├── .env.example         # Environment template
├── next.config.js       # Next config
├── tailwind.config.ts   # Tailwind config
└── package.json         # Dependencies
```

## Hackathon Submission Checklist

- [ ] Working MVP deployed
- [ ] Demo video recorded
- [ ] Documentation complete
- [ ] GitHub repo public
- [ ] DeAura token launched
- [ ] $200K volume achieved
- [ ] Pitch deck ready

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Jupiter API](https://station.jup.ag/)
- [OpenAI API](https://platform.openai.com)
- [Supabase Docs](https://supabase.com/docs)
- [Solana Web3](https://solana-labs.github.io/solana-web3.js/)

## Support

- Open an issue on GitHub
- Contact on Telegram: @tokenton26
- Discord: Coming soon

---

**Built with 🦞 by yoiioy_familiar**
