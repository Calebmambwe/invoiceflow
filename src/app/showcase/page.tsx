"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MessageSquare, BarChart3, Music, Wallet, Dumbbell, BookOpen,
  ArrowRight, Sparkles
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const designs = [
  {
    title: "AI Chat Interface",
    description: "Dark-themed conversational AI with streaming, code blocks, and model selector",
    href: "/showcase/ai-chat",
    icon: MessageSquare,
    gradient: "from-violet-500 to-purple-600",
    tag: "SaaS",
  },
  {
    title: "Analytics Dashboard",
    description: "Real-time metrics, charts, KPIs, and data tables with filtering",
    href: "/showcase/dashboard",
    icon: BarChart3,
    gradient: "from-blue-500 to-cyan-500",
    tag: "Enterprise",
  },
  {
    title: "Music Player",
    description: "Spotify-inspired player with album art, queue, and waveform visualizer",
    href: "/showcase/music",
    icon: Music,
    gradient: "from-green-500 to-emerald-600",
    tag: "Consumer",
  },
  {
    title: "Crypto Wallet",
    description: "Portfolio tracker with token balances, price charts, and send/receive",
    href: "/showcase/wallet",
    icon: Wallet,
    gradient: "from-orange-500 to-amber-500",
    tag: "Fintech",
  },
  {
    title: "Fitness Tracker",
    description: "Workout logging, progress rings, streak calendar, and body metrics",
    href: "/showcase/fitness",
    icon: Dumbbell,
    gradient: "from-rose-500 to-pink-600",
    tag: "Health",
  },
  {
    title: "Learning Platform",
    description: "Course cards, progress tracking, video player, and achievement badges",
    href: "/showcase/learning",
    icon: BookOpen,
    gradient: "from-indigo-500 to-blue-600",
    tag: "EdTech",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function ShowcasePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h1 className="font-bold text-lg">Design Showcase</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold tracking-tight mb-3">
            What I Can Build
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Each design is a fully functional, interactive app — not a mockup.
            Built with Next.js 15, Tailwind CSS, shadcn/ui, and Framer Motion.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {designs.map((design) => (
            <motion.div key={design.title} variants={item}>
              <Link href={design.href} className="group block">
                <div className="relative overflow-hidden rounded-xl border bg-card transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  {/* Gradient header */}
                  <div className={`h-32 bg-gradient-to-br ${design.gradient} flex items-center justify-center relative`}>
                    <design.icon className="h-12 w-12 text-white/90" />
                    <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider bg-white/20 text-white px-2 py-0.5 rounded-full backdrop-blur-sm">
                      {design.tag}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-lg">{design.title}</h3>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {design.description}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-sm text-muted-foreground">
            Built in one session with Claude Code
          </p>
        </motion.div>
      </main>
    </div>
  );
}
