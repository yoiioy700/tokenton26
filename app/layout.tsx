import type { Metadata } from "next";
import "./globals.css";
import { WalletProvider } from "@/components/wallet-provider";

export const metadata: Metadata = {
  title: "DeAura - AI Trading Agent",
  description: "AI-powered DeFi trading agent for Solana",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ 
        background: '#0a0a0a', 
        color: 'white', 
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        minHeight: '100vh',
        margin: 0 
      }}>
        <WalletProvider>
          {children}
        </WalletProvider>
      </body>
    </html>
  );
}
