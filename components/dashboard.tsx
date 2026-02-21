"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Bot,
  ArrowRightLeft,
  Clock,
  CheckCircle2,
  XCircle,
  Sparkles,
  Activity,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

// Mock data
const portfolio = {
  totalValue: 2450.5,
  dailyChange: 12.4,
  dailyChangeValue: 299.42,
  usdcBalance: 1500.2,
  solBalance: 8.5,
  solPrice: 111.82,
};

const agentConfig = {
  isActive: true,
  riskLevel: 5,
  maxTrade: 1000,
  lastHeartbeat: "2 minutes ago",
  autoApprove: false,
};

const proposals = [
  {
    id: 1,
    tokenIn: "USDC",
    tokenOut: "SOL",
    amount: 500,
    expectedOutput: 4.45,
    confidence: 85,
    reasoning: "Strong bullish momentum detected. Volume up 40% in 24h.",
    status: "pending",
    timestamp: "5 min ago",
  },
  {
    id: 2,
    tokenIn: "USDC",
    tokenOut: "BONK",
    amount: 200,
    expectedOutput: 2500000,
    confidence: 72,
    reasoning: "Social sentiment positive. Breaking resistance level.",
    status: "pending",
    timestamp: "12 min ago",
  },
];

const tradeHistory = [
  { action: "Bought SOL", amount: "+$445", time: "1h ago", status: "success", txHash: "7x8f...a2b3" },
  { action: "Sold BONK", amount: "-$200", time: "3h ago", status: "success", txHash: "9c1d...e4f5" },
];

// Utility Components
const PriceChange = ({ value, className }: { value: number; className?: string }) => (
  <div
    className={cn(
      "flex items-center gap-1 text-sm font-medium",
      value >= 0 ? "text-emerald-400" : "text-rose-400",
      className
    )}
  >
    {value >= 0 ? (
      <TrendingUp className="h-4 w-4" />
    ) : (
      <TrendingDown className="h-4 w-4" />
    )}
    <span>{value >= 0 ? "+" : ""}{value.toFixed(2)}%</span>
  </div>
);

const TokenIcon = ({ symbol, size = "md" }: { symbol: string; size?: "sm" | "md" | "lg" }) => {
  const sizeClasses = {
    sm: "h-6 w-6 text-xs",
    md: "h-8 w-8 text-sm",
    lg: "h-12 w-12 text-lg",
  };

  const gradients: Record<string, string> = {
    USDC: "from-[#2775CA] to-[#2775CA]/70",
    SOL: "from-[#14F195] to-[#9945FF]",
    BONK: "bg-orange-500",
    DEFAULT: "from-violet-600 to-fuchsia-600",
  };

  const gradient = gradients[symbol] || gradients.DEFAULT;

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-gradient-to-br font-bold text-white",
        sizeClasses[size],
        !gradient.includes("bg-") && gradient
      )}
      style={gradient.startsWith("bg-") ? { backgroundColor: "#F7931A" } : undefined}
    >
      {symbol[0]}
    </div>
  );
};

export function Dashboard() {
  return (
    <div className="min-h-screen bg-neutral-950 pb-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-white/5 bg-gradient-to-b from-neutral-900/50 to-neutral-950 pb-8 pt-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-6">
            {/* Status Badge */}
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10">
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <span className="text-sm font-medium text-emerald-400">Agent Active</span>
              <span className="text-sm text-neutral-500">• Last heartbeat {agentConfig.lastHeartbeat}</span>
            </div>

            {/* Total Value */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-neutral-400">Total Portfolio Value</p>
              <div className="flex items-baseline gap-4">
                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  ${portfolio.totalValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h1>
                <PriceChange value={portfolio.dailyChange} />
              </div>
              <p className="text-sm text-emerald-400/80">
                +${portfolio.dailyChangeValue.toLocaleString("en-US", { minimumFractionDigits: 2 })} today
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="bg-white/5 p-1">
            <TabsTrigger value="overview" className="data-[state=active]:bg-white/10">Overview</TabsTrigger>
            <TabsTrigger value="proposals" className="data-[state=active]:bg-white/10">
              Proposals
              {proposals.length > 0 && (
                <span className="ml-2 rounded-full bg-violet-500 px-2 py-0.5 text-xs font-medium text-white">{proposals.length}</span>
              )}
            </TabsTrigger>
            <TabsTrigger value="activity" className="data-[state=active]:bg-white/10">Activity</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Asset Cards */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="overflow-hidden border-white/5 bg-gradient-to-br from-neutral-900 to-neutral-900/50">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <TokenIcon symbol="USDC" />
                    <div>
                      <CardTitle className="text-base font-medium text-white">USDC</CardTitle>
                      <CardDescription className="text-xs text-neutral-400">Fiat Stablecoin</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-bold text-white">
                      ${portfolio.usdcBalance.toLocaleString()}
                    </span>
                    <PriceChange value={0.01} />
                  </div>
                  <p className="mt-1 text-sm text-neutral-500">Available for trading</p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden border-white/5 bg-gradient-to-br from-neutral-900 to-neutral-900/50">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <TokenIcon symbol="SOL" />
                    <div>
                      <CardTitle className="text-base font-medium text-white">SOL</CardTitle>
                      <CardDescription className="text-xs text-neutral-400">Solana</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-bold text-white">{portfolio.solBalance} SOL</span>
                    <PriceChange value={12.4} />
                  </div>
                  <p className="mt-1 text-sm text-neutral-500">~${(portfolio.solBalance * portfolio.solPrice).toFixed(2)} USD</p>
                </CardContent>
              </Card>
            </div>

            {/* AI Status Card */}
            <Card className="border-white/5 bg-gradient-to-r from-violet-600/10 via-fuchsia-600/10 to-purple-600/10">
              <CardContent className="py-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">AI Agent Status</h3>
                    <p className="mt-1 text-sm text-neutral-400">
                      Your agent is actively monitoring markets and will generate proposals when opportunities are detected.
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-violet-400" />
                        <span className="text-sm text-neutral-300">Risk Level:</span>
                        <span className="text-sm font-medium text-white">{agentConfig.riskLevel}/10</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Wallet className="h-4 w-4 text-violet-400" />
                        <span className="text-sm text-neutral-300">Max Trade:</span>
                        <span className="text-sm font-medium text-white">${agentConfig.maxTrade} USDC</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-violet-400" />
                        <span className="text-sm text-neutral-300">Auto-Approve:</span>
                        <span className={cn("text-sm font-medium", agentConfig.autoApprove ? "text-emerald-400" : "text-neutral-500")}>{agentConfig.autoApprove ? "On" : "Off"}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Proposals Tab */}
          <TabsContent value="proposals" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Pending Proposals</h2>
              <Button variant="outline" size="sm" className="gap-2 border-white/10 text-neutral-300 hover:bg-white/5 hover:text-white">
                <Bot className="h-4 w-4" />
                Trigger Analysis
              </Button>
            </div>

            {proposals.length > 0 ? (
              <div className="space-y-3">
                {proposals.map((proposal) => (
                  <Card
                    key={proposal.id}
                    className="overflow-hidden border-white/5 bg-neutral-900/50 transition-all hover:border-violet-500/30"
                  >
                    <CardContent className="p-4">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex -space-x-2">
                            <TokenIcon symbol={proposal.tokenIn} size="sm" />
                            <TokenIcon symbol={proposal.tokenOut} size="sm" />
                          </div>
                          <div>
                            <p className="font-medium text-white">
                              {proposal.tokenIn} → {proposal.tokenOut}
                            </p>
                            <p className="text-sm text-neutral-400">{proposal.timestamp}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 sm:gap-6">
                          <div className="text-right">
                            <p className="text-sm text-neutral-400">Amount</p>
                            <p className="font-medium text-white">${proposal.amount}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-neutral-400">Expected</p>
                            <p className="font-medium text-emerald-400">{proposal.expectedOutput} {proposal.tokenOut}</p>
                          </div>
                          <div className="w-24">
                            <p className="mb-1 text-xs text-neutral-400">Confidence {proposal.confidence}%</p>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-800">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                                style={{ width: `${proposal.confidence}%` }}
                              />
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="border-rose-500/30 text-rose-400 hover:bg-rose-500/10">
                              <XCircle className="mr-1 h-4 w-4" />
                              Reject
                            </Button>
                            <Button size="sm" className="bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30">
                              <CheckCircle2 className="mr-1 h-4 w-4" />
                              Approve
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 rounded-lg bg-white/5 p-3">
                        <p className="text-sm text-neutral-400">
                          <span className="font-medium text-violet-400">AI Reasoning: </span>{proposal.reasoning}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="border-white/5 bg-neutral-900/50">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Bot className="mb-4 h-12 w-12 text-neutral-600" />
                  <p className="text-lg font-medium text-white">No Pending Proposals</p>
                  <p className="text-sm text-neutral-400">Your AI agent will generate proposals when opportunities are detected.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity" className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
            <div className="space-y-3">
              {tradeHistory.map((trade, index) => (
                <Card key={index} className="border-white/5 bg-neutral-900/50">
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-xl",
                          trade.action.includes("Bought") ? "bg-emerald-500/10" : "bg-rose-500/10"
                        )}
                      >
                        <ArrowRightLeft
                          className={cn(
                            "h-5 w-5",
                            trade.action.includes("Bought") ? "text-emerald-400" : "text-rose-400"
                          )}
                        />
                      </div>
                      <div>
                        <p className="font-medium text-white">{trade.action}</p>
                        <div className="flex items-center gap-2 text-sm text-neutral-400">
                          <Clock className="h-3 w-3" />
                          {trade.time}
                          <span className="text-neutral-600">•</span>
                          <span className="font-mono">{trade.txHash}</span>
                        </div>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "text-sm font-medium",
                        trade.amount.startsWith("+") ? "text-emerald-400" : "text-rose-400"
                      )}
                    >
                      {trade.amount}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
