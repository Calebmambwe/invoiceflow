"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, ArrowDownLeft, Wallet, TrendingUp, TrendingDown,
  Send, QrCode, ChevronLeft, Eye, EyeOff, Copy, Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const tokens = [
  { symbol: "BTC", name: "Bitcoin", balance: 0.4231, value: 28420.50, change: +2.4, color: "from-orange-400 to-orange-600" },
  { symbol: "ETH", name: "Ethereum", balance: 3.892, value: 12890.20, change: -1.2, color: "from-indigo-400 to-purple-600" },
  { symbol: "SOL", name: "Solana", balance: 45.0, value: 6750.00, change: +5.8, color: "from-violet-400 to-fuchsia-500" },
  { symbol: "USDC", name: "USD Coin", balance: 5200.0, value: 5200.00, change: 0, color: "from-blue-400 to-cyan-500" },
  { symbol: "AVAX", name: "Avalanche", balance: 120.5, value: 3615.00, change: +3.1, color: "from-red-400 to-rose-600" },
];

const transactions = [
  { type: "receive", token: "ETH", amount: "+0.5 ETH", value: "$1,655", from: "0x7a2F...3d4E", time: "2h ago" },
  { type: "send", token: "BTC", amount: "-0.02 BTC", value: "$1,344", from: "0x3b1C...9f2A", time: "5h ago" },
  { type: "receive", token: "USDC", amount: "+2,500 USDC", value: "$2,500", from: "0x9e4D...1c8B", time: "1d ago" },
  { type: "send", token: "SOL", amount: "-10 SOL", value: "$1,500", from: "0x5f7E...2a6C", time: "2d ago" },
  { type: "receive", token: "ETH", amount: "+1.2 ETH", value: "$3,972", from: "0x1d3A...7b5F", time: "3d ago" },
];

export default function WalletPage() {
  const [hideBalance, setHideBalance] = useState(false);
  const [copied, setCopied] = useState(false);
  const totalValue = tokens.reduce((sum, t) => sum + t.value, 0);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-800 px-4 h-14 flex items-center justify-between max-w-2xl mx-auto w-full">
        <Link href="/showcase" className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm">
          <ChevronLeft className="h-4 w-4" /> Back
        </Link>
        <div className="flex items-center gap-2">
          <Wallet className="h-5 w-5 text-orange-400" />
          <span className="font-bold">CryptoVault</span>
        </div>
        <button onClick={() => setHideBalance(!hideBalance)} className="text-zinc-500 hover:text-white">
          {hideBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Balance Card */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="bg-gradient-to-br from-zinc-900 to-zinc-800 border-zinc-700 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-purple-500/5" />
            <CardContent className="p-6 relative">
              <p className="text-sm text-zinc-400 mb-1">Total Balance</p>
              <h2 className="text-4xl font-bold tracking-tight mb-1">
                {hideBalance ? "••••••" : `$${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
              </h2>
              <div className="flex items-center gap-1 text-green-400 text-sm">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>+$1,242.30 (2.3%) today</span>
              </div>

              {/* Wallet address */}
              <div className="mt-4 flex items-center gap-2 bg-zinc-800/50 rounded-lg px-3 py-2">
                <span className="text-xs text-zinc-500 font-mono">0x7a2F...3d4E</span>
                <button onClick={handleCopy} className="text-zinc-500 hover:text-white">
                  {copied ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-4">
                <Button className="flex-1 bg-orange-500 hover:bg-orange-400 text-white">
                  <Send className="h-4 w-4 mr-2" /> Send
                </Button>
                <Button className="flex-1 bg-zinc-700 hover:bg-zinc-600 text-white">
                  <QrCode className="h-4 w-4 mr-2" /> Receive
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Token List */}
        <div>
          <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">Assets</h3>
          <div className="space-y-2">
            {tokens.map((token, i) => (
              <motion.div
                key={token.symbol}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800/70 transition-colors cursor-pointer">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${token.color} flex items-center justify-center text-white font-bold text-xs`}>
                        {token.symbol.slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{token.name}</p>
                        <p className="text-xs text-zinc-500">
                          {hideBalance ? "••••" : `${token.balance} ${token.symbol}`}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-sm">
                        {hideBalance ? "••••" : `$${token.value.toLocaleString()}`}
                      </p>
                      <div className={`flex items-center justify-end gap-0.5 text-xs ${
                        token.change > 0 ? "text-green-400" : token.change < 0 ? "text-red-400" : "text-zinc-500"
                      }`}>
                        {token.change > 0 ? <TrendingUp className="h-3 w-3" /> : token.change < 0 ? <TrendingDown className="h-3 w-3" /> : null}
                        {token.change > 0 ? "+" : ""}{token.change}%
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Transactions */}
        <div>
          <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">Recent Activity</h3>
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="p-0 divide-y divide-zinc-800">
              {transactions.map((tx, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      tx.type === "receive" ? "bg-green-500/10" : "bg-red-500/10"
                    }`}>
                      {tx.type === "receive" ? (
                        <ArrowDownLeft className="h-4 w-4 text-green-400" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4 text-red-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{tx.amount}</p>
                      <p className="text-xs text-zinc-500">{tx.from} &middot; {tx.time}</p>
                    </div>
                  </div>
                  <span className="text-sm text-zinc-400">{tx.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
