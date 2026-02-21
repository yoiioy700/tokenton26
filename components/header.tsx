"use client";

import { useState } from "react";
import { Wallet, Menu, X, Bot, Zap, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Header() {
  const [isConnected, setIsConnected] = useState(false);
  const [agentStatus, setAgentStatus] = useState<"active" | "idle" | "error">("active");

  const handleConnect = () => {
    setIsConnected(!isConnected);
  };

  const statusConfig = {
    active: { color: "bg-emerald-500", text: "Active", pulse: true },
    idle: { color: "bg-amber-500", text: "Idle", pulse: false },
    error: { color: "bg-rose-500", text: "Error", pulse: false },
  };

  const status = statusConfig[agentStatus];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-neutral-900/90 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 ring-2 ring-violet-500/20">
            <Bot className="h-5 w-5 text-white" />
            <div className={cn("absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-neutral-900", status.color, status.pulse && "animate-pulse")} />
          </div>
          <div className="hidden flex-col sm:flex">
            <span className="text-lg font-bold tracking-tight text-white">
              DeAura
            </span>
            <span className="text-xs font-medium text-neutral-400">
              AI Trading Agent
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {[
            { label: "Dashboard", href: "/", active: true },
            { label: "Proposals", href: "/proposals", count: 3 },
            { label: "History", href: "/history" },
            { label: "Settings", href: "/settings" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={cn(
                "relative flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200",
                item.active
                  ? "bg-white/5 text-white"
                  : "text-neutral-400 hover:bg-white/5 hover:text-white"
              )}
            >
              {item.label}
              {item.count && (
                <span className="flex h-5 items-center justify-center rounded-full bg-violet-500/20 px-1.5 text-xs font-semibold text-violet-400 ring-1 ring-violet-500/20">
                  {item.count}
                </span>
              )}
            </a>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative h-10 w-10 rounded-xl text-neutral-400 hover:bg-white/5 hover:text-white"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-neutral-900" />
          </Button>

          {/* Connect Wallet Button */}
          <Button
            onClick={handleConnect}
            className={cn(
              "relative h-10 gap-2 rounded-xl px-4 font-medium transition-all duration-300",
              isConnected
                ? "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 ring-1 ring-emerald-500/30"
                : "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:from-violet-500 hover:to-fuchsia-500 shadow-lg shadow-violet-500/25"
            )}
          >
            <Wallet className="h-4 w-4" />
            <span className="hidden sm:inline">
              {isConnected ? "7x9f...a2B3" : "Connect Wallet"}
            </span>
            <span className="sm:hidden">{isConnected ? "7x9f..." : "Connect"}</span>
          </Button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-xl text-neutral-400 hover:bg-white/5 hover:text-white"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="border-white/5 bg-neutral-900 p-0">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b border-white/5 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600">
                      <Bot className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-lg font-bold text-white">DeAura</span>
                  </div>
                </div>
                <nav className="flex-1 space-y-1 p-4">
                  {["Dashboard", "Proposals", "History", "Settings"].map((item) => (
                    <a
                      key={item}
                      href={`/${item.toLowerCase()}`}
                      className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-neutral-400 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      {item}
                    </a>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
