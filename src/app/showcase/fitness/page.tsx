"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Flame, Footprints, Timer, Trophy, ChevronLeft, Dumbbell,
  Heart, TrendingUp, Calendar, Zap, Target
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const streakData = [true, true, true, false, true, true, true];
const weeklyMinutes = [45, 60, 30, 0, 55, 75, 40];

const workouts = [
  { name: "Morning Run", type: "Cardio", duration: "32 min", cal: 340, icon: Footprints, time: "7:00 AM" },
  { name: "Upper Body", type: "Strength", duration: "45 min", cal: 280, icon: Dumbbell, time: "6:00 PM" },
  { name: "HIIT Session", type: "Cardio", duration: "20 min", cal: 310, icon: Zap, time: "12:00 PM" },
];

const achievements = [
  { name: "7-Day Streak", icon: Flame, earned: true, color: "text-orange-400" },
  { name: "1000 Cal Week", icon: Target, earned: true, color: "text-green-400" },
  { name: "Early Bird", icon: Timer, earned: true, color: "text-blue-400" },
  { name: "Iron Will", icon: Trophy, earned: false, color: "text-zinc-600" },
];

function ProgressRing({ value, max, size = 120, stroke = 8, color = "text-green-500" }: {
  value: number; max: number; size?: number; stroke?: number; color?: string;
}) {
  const radius = (size - stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  const percent = Math.min(value / max, 1);
  const offset = circumference - percent * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} strokeWidth={stroke}
          className="fill-none stroke-zinc-800" />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius} strokeWidth={stroke}
          className={`fill-none stroke-current ${color}`}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
          strokeDasharray={circumference}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold">{value}</span>
        <span className="text-[10px] text-zinc-500 uppercase">/ {max}</span>
      </div>
    </div>
  );
}

export default function FitnessPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 px-4 h-14 flex items-center justify-between max-w-2xl mx-auto w-full">
        <Link href="/showcase" className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm">
          <ChevronLeft className="h-4 w-4" /> Back
        </Link>
        <div className="flex items-center gap-2">
          <Dumbbell className="h-5 w-5 text-rose-400" />
          <span className="font-bold">FitPulse</span>
        </div>
        <Badge className="bg-orange-500/20 text-orange-400 border-none text-xs">
          <Flame className="h-3 w-3 mr-1" /> 6 day streak
        </Badge>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Progress Rings */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-around">
                <div className="text-center">
                  <ProgressRing value={930} max={1200} color="text-rose-500" />
                  <p className="text-xs text-zinc-500 mt-2">Calories</p>
                </div>
                <div className="text-center">
                  <ProgressRing value={42} max={60} size={100} color="text-green-500" />
                  <p className="text-xs text-zinc-500 mt-2">Minutes</p>
                </div>
                <div className="text-center">
                  <ProgressRing value={8243} max={10000} size={100} color="text-blue-500" />
                  <p className="text-xs text-zinc-500 mt-2">Steps</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Week Streak */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-2">
              <Calendar className="h-4 w-4 text-zinc-400" /> This Week
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between">
              {weekDays.map((day, i) => (
                <div key={day} className="flex flex-col items-center gap-2">
                  <div className="h-16 w-6 bg-zinc-800 rounded-full overflow-hidden flex flex-col-reverse">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(weeklyMinutes[i] / 75) * 100}%` }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      className={`rounded-full ${weeklyMinutes[i] > 0 ? "bg-rose-500" : "bg-zinc-700"}`}
                    />
                  </div>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    streakData[i]
                      ? "bg-green-500/20 text-green-400"
                      : "bg-zinc-800 text-zinc-600"
                  }`}>
                    {streakData[i] ? "✓" : "·"}
                  </div>
                  <span className="text-[10px] text-zinc-500">{day}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Today's Workouts */}
        <div>
          <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">Today&apos;s Workouts</h3>
          <div className="space-y-2">
            {workouts.map((workout, i) => (
              <motion.div
                key={workout.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800/70 transition-colors">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
                        <workout.icon className="h-5 w-5 text-rose-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{workout.name}</p>
                        <p className="text-xs text-zinc-500">{workout.time} &middot; {workout.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{workout.duration}</p>
                      <p className="text-xs text-orange-400">{workout.cal} cal</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">Achievements</h3>
          <div className="grid grid-cols-4 gap-3">
            {achievements.map((a) => (
              <div key={a.name} className={`flex flex-col items-center gap-1.5 p-3 rounded-xl ${
                a.earned ? "bg-zinc-900 border border-zinc-800" : "bg-zinc-900/50 opacity-40"
              }`}>
                <a.icon className={`h-6 w-6 ${a.color}`} />
                <span className="text-[10px] text-center text-zinc-400 leading-tight">{a.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Heart Rate */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
              <Heart className="h-6 w-6 text-red-400 animate-pulse" />
            </div>
            <div>
              <p className="text-2xl font-bold">72 <span className="text-sm font-normal text-zinc-500">bpm</span></p>
              <p className="text-xs text-zinc-500">Resting heart rate &middot; Normal</p>
            </div>
            <div className="ml-auto flex items-center gap-1 text-green-400 text-xs">
              <TrendingUp className="h-3 w-3" /> -3 bpm this week
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
