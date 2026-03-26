"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send, Bot, User, Plus, Settings, ChevronDown, Sparkles,
  Code, Copy, Check, Menu, X, MessageSquare, Trash2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface Chat {
  id: string;
  title: string;
  messages: Message[];
}

const sampleCode = `function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Optimized with memoization
function fibMemo(n: number, memo: Map<number, number> = new Map()): number {
  if (memo.has(n)) return memo.get(n)!;
  if (n <= 1) return n;
  const result = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  memo.set(n, result);
  return result;
}`;

const initialChats: Chat[] = [
  {
    id: "1",
    title: "Fibonacci optimization",
    messages: [
      { id: "1a", role: "user", content: "Write a fibonacci function in TypeScript with memoization", timestamp: new Date() },
      { id: "1b", role: "assistant", content: `Here's a fibonacci function with memoization for O(n) performance:\n\n\`\`\`typescript\n${sampleCode}\n\`\`\`\n\nThe memoized version caches computed values, reducing the time complexity from O(2^n) to O(n). Each value is computed only once.`, timestamp: new Date() },
    ],
  },
  { id: "2", title: "React best practices", messages: [] },
  { id: "3", title: "API design patterns", messages: [] },
];

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative my-3 rounded-lg overflow-hidden border bg-zinc-950 dark:bg-zinc-900">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-800/50 border-b border-zinc-700">
        <span className="text-xs text-zinc-400 font-mono">typescript</span>
        <button onClick={handleCopy} className="text-zinc-400 hover:text-white transition-colors">
          {copied ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm font-mono text-zinc-300 leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function renderContent(content: string) {
  const parts = content.split(/(```[\s\S]*?```)/g);
  return parts.map((part, i) => {
    if (part.startsWith("```")) {
      const code = part.replace(/```\w*\n?/, "").replace(/```$/, "").trim();
      return <CodeBlock key={i} code={code} />;
    }
    return (
      <span key={i} className="whitespace-pre-wrap">
        {part.split("\n").map((line, j) => (
          <span key={j}>
            {line}
            {j < part.split("\n").length - 1 && <br />}
          </span>
        ))}
      </span>
    );
  });
}

export default function AIChatPage() {
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [activeChat, setActiveChat] = useState("1");
  const [input, setInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [model, setModel] = useState("Opus 4.6");
  const [showModelMenu, setShowModelMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentChat = chats.find((c) => c.id === activeChat);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentChat?.messages.length]);

  const handleSend = () => {
    if (!input.trim() || !currentChat) return;
    const newMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat ? { ...c, messages: [...c.messages, newMsg] } : c
      )
    );
    setInput("");

    // Simulate AI response
    setTimeout(() => {
      const response: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "I'd be happy to help with that! Let me think about the best approach...\n\nBased on your request, here's what I recommend:\n\n1. **Start with the data model** — define your types first\n2. **Build the API layer** — use tRPC or REST\n3. **Create the UI components** — leverage shadcn/ui\n4. **Add validation** — Zod schemas at boundaries\n\nWould you like me to elaborate on any of these steps?",
        timestamp: new Date(),
      };
      setChats((prev) =>
        prev.map((c) =>
          c.id === activeChat ? { ...c, messages: [...c.messages, response] } : c
        )
      );
    }, 1500);
  };

  const models = ["Opus 4.6", "Sonnet 4.6", "Haiku 4.5", "GPT-4o", "Gemini Pro"];

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 fixed lg:relative z-30 w-72 h-full bg-zinc-900 border-r border-zinc-800 flex flex-col transition-transform duration-200`}>
        <div className="p-4 border-b border-zinc-800">
          <Button onClick={() => { const id = crypto.randomUUID(); setChats(prev => [...prev, { id, title: "New chat", messages: [] }]); setActiveChat(id); }} className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-100" size="sm">
            <Plus className="h-4 w-4 mr-2" /> New Chat
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => { setActiveChat(chat.id); setSidebarOpen(false); }}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm flex items-center gap-2 transition-colors ${
                activeChat === chat.id
                  ? "bg-zinc-800 text-white"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"
              }`}
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              <span className="truncate">{chat.title}</span>
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-zinc-800">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            <span>Connected</span>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="border-b border-zinc-800 bg-zinc-900/80 backdrop-blur-sm px-4 h-14 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="lg:hidden text-zinc-400" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>

            {/* Model selector */}
            <div className="relative">
              <button
                onClick={() => setShowModelMenu(!showModelMenu)}
                className="flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
              >
                <Sparkles className="h-4 w-4 text-violet-400" />
                {model}
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {showModelMenu && (
                <div className="absolute top-full mt-1 left-0 bg-zinc-800 border border-zinc-700 rounded-lg py-1 shadow-xl z-10 min-w-[160px]">
                  {models.map((m) => (
                    <button
                      key={m}
                      onClick={() => { setModel(m); setShowModelMenu(false); }}
                      className={`w-full text-left px-3 py-2 text-sm hover:bg-zinc-700 transition-colors ${
                        model === m ? "text-violet-400" : "text-zinc-300"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <ThemeToggle />
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          {currentChat?.messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-4"
              >
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mx-auto">
                  <Bot className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-zinc-200">How can I help you today?</h2>
                <p className="text-sm text-zinc-500 max-w-md">
                  Ask me anything — code, architecture, debugging, or brainstorming.
                </p>
              </motion.div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto py-6 px-4 space-y-6">
              <AnimatePresence mode="popLayout">
                {currentChat?.messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
                  >
                    {msg.role === "assistant" && (
                      <div className="shrink-0 h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mt-0.5">
                        <Bot className="h-4 w-4 text-white" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-violet-600 text-white rounded-br-sm"
                          : "bg-zinc-800 text-zinc-200 rounded-bl-sm"
                      }`}
                    >
                      {renderContent(msg.content)}
                    </div>
                    {msg.role === "user" && (
                      <div className="shrink-0 h-8 w-8 rounded-lg bg-zinc-700 flex items-center justify-center mt-0.5">
                        <User className="h-4 w-4 text-zinc-300" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-zinc-800 p-4 bg-zinc-900/50">
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-2 items-end bg-zinc-800 rounded-xl border border-zinc-700 focus-within:border-violet-500/50 transition-colors p-1">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Message Claude..."
                rows={1}
                className="flex-1 bg-transparent text-sm text-zinc-100 placeholder-zinc-500 resize-none px-3 py-2.5 focus:outline-none max-h-32"
              />
              <Button
                size="icon"
                onClick={handleSend}
                disabled={!input.trim()}
                className="shrink-0 h-9 w-9 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-30"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-[11px] text-zinc-600 text-center mt-2">
              Claude can make mistakes. Verify important information.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
