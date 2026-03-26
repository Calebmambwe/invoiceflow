"use client";

import { motion } from "framer-motion";
import {
  TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart,
  Eye, ArrowUpRight, BarChart3, Activity, Globe, Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/theme-toggle";

const stats = [
  { label: "Revenue", value: "$48,239", change: "+12.5%", trend: "up" as const, icon: DollarSign, color: "text-green-500" },
  { label: "Users", value: "2,847", change: "+8.2%", trend: "up" as const, icon: Users, color: "text-blue-500" },
  { label: "Orders", value: "1,423", change: "-3.1%", trend: "down" as const, icon: ShoppingCart, color: "text-orange-500" },
  { label: "Page Views", value: "89.2K", change: "+24.7%", trend: "up" as const, icon: Eye, color: "text-purple-500" },
];

const chartData = [35, 45, 32, 67, 54, 78, 65, 82, 73, 91, 85, 95];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const recentOrders = [
  { id: "#4521", customer: "Sarah Chen", amount: "$249.00", status: "completed", time: "2m ago" },
  { id: "#4520", customer: "James Wilson", amount: "$89.99", status: "processing", time: "15m ago" },
  { id: "#4519", customer: "Maria Garcia", amount: "$432.50", status: "completed", time: "1h ago" },
  { id: "#4518", customer: "Alex Turner", amount: "$67.00", status: "pending", time: "2h ago" },
  { id: "#4517", customer: "Lisa Park", amount: "$189.99", status: "completed", time: "3h ago" },
];

const topPages = [
  { page: "/products", views: "12,847", bounce: "32%", time: "4:23" },
  { page: "/pricing", views: "8,432", bounce: "45%", time: "2:11" },
  { page: "/blog/ai-trends", views: "6,291", bounce: "28%", time: "6:47" },
  { page: "/about", views: "4,103", bounce: "51%", time: "1:38" },
];

const statusColors: Record<string, string> = {
  completed: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  processing: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  const maxChart = Math.max(...chartData);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-14">
          <div className="flex items-center gap-3">
            <BarChart3 className="h-5 w-5 text-primary" />
            <h1 className="font-bold text-lg">Analytics</h1>
            <Badge variant="secondary" className="text-[10px]">Live</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs gap-1">
              <Activity className="h-3 w-3 text-green-500" />
              247 online
            </Badge>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
          {/* KPI Cards */}
          <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="relative overflow-hidden">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
                      <div className="flex items-center gap-1">
                        {stat.trend === "up" ? (
                          <TrendingUp className="h-3.5 w-3.5 text-green-500" />
                        ) : (
                          <TrendingDown className="h-3.5 w-3.5 text-red-500" />
                        )}
                        <span className={`text-xs font-medium ${stat.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                          {stat.change}
                        </span>
                        <span className="text-xs text-muted-foreground">vs last month</span>
                      </div>
                    </div>
                    <div className={`p-2.5 rounded-xl bg-muted ${stat.color}`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          {/* Chart + Orders */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Revenue Chart */}
            <motion.div variants={item} className="lg:col-span-2">
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Revenue Overview</CardTitle>
                    <Badge variant="outline" className="text-xs">2026</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end gap-1.5 h-48 mt-4">
                    {chartData.map((value, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${(value / maxChart) * 100}%` }}
                          transition={{ duration: 0.5, delay: i * 0.05 }}
                          className={`w-full rounded-t-md ${
                            i === chartData.length - 1
                              ? "bg-primary"
                              : "bg-primary/20 dark:bg-primary/30"
                          }`}
                        />
                        <span className="text-[10px] text-muted-foreground">{months[i]}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Orders */}
            <motion.div variants={item}>
              <Card className="h-full">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Recent Orders</CardTitle>
                    <button className="text-xs text-primary hover:underline">View all</button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between py-1.5">
                        <div className="space-y-0.5 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium truncate">{order.customer}</span>
                            <Badge className={`${statusColors[order.status]} border-none text-[10px] px-1.5 py-0`}>
                              {order.status}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{order.id}</span>
                            <span className="flex items-center gap-0.5">
                              <Clock className="h-3 w-3" />
                              {order.time}
                            </span>
                          </div>
                        </div>
                        <span className="text-sm font-semibold shrink-0">{order.amount}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Top Pages */}
          <motion.div variants={item}>
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Globe className="h-4 w-4" /> Top Pages
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-[1fr_80px_80px_80px] gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider pb-2">
                  <span>Page</span>
                  <span className="text-right">Views</span>
                  <span className="text-right">Bounce</span>
                  <span className="text-right">Avg Time</span>
                </div>
                <Separator className="mb-2" />
                {topPages.map((page) => (
                  <div key={page.page} className="grid grid-cols-[1fr_80px_80px_80px] gap-2 py-2.5 text-sm items-center hover:bg-muted/30 rounded px-1 -mx-1 transition-colors">
                    <span className="font-mono text-xs text-primary flex items-center gap-1">
                      <ArrowUpRight className="h-3 w-3" />
                      {page.page}
                    </span>
                    <span className="text-right font-medium">{page.views}</span>
                    <span className="text-right text-muted-foreground">{page.bounce}</span>
                    <span className="text-right text-muted-foreground">{page.time}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
