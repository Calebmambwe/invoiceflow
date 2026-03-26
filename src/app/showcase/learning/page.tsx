"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen, Play, Clock, Trophy, Star, ChevronLeft, ChevronRight,
  Bookmark, BarChart3, Flame, CheckCircle2, Lock, GraduationCap
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const courses = [
  {
    title: "Advanced TypeScript Patterns",
    instructor: "Sarah Chen",
    progress: 68,
    lessons: 24,
    completed: 16,
    duration: "8h 30m",
    gradient: "from-blue-500 to-indigo-600",
    tag: "In Progress",
  },
  {
    title: "System Design Masterclass",
    instructor: "Alex Rivera",
    progress: 35,
    lessons: 32,
    completed: 11,
    duration: "12h 15m",
    gradient: "from-purple-500 to-pink-500",
    tag: "In Progress",
  },
  {
    title: "React Performance Deep Dive",
    instructor: "James Park",
    progress: 100,
    lessons: 18,
    completed: 18,
    duration: "6h 45m",
    gradient: "from-cyan-500 to-blue-500",
    tag: "Completed",
  },
];

const upcomingLessons = [
  { title: "Mapped Types & Conditional Types", course: "Advanced TypeScript", duration: "18 min", locked: false },
  { title: "Template Literal Types", course: "Advanced TypeScript", duration: "22 min", locked: false },
  { title: "Type-Level Programming", course: "Advanced TypeScript", duration: "25 min", locked: true },
  { title: "CAP Theorem in Practice", course: "System Design", duration: "30 min", locked: false },
];

const badges = [
  { name: "Fast Learner", icon: Flame, earned: true, color: "text-orange-400 bg-orange-500/10" },
  { name: "Completionist", icon: Trophy, earned: true, color: "text-yellow-400 bg-yellow-500/10" },
  { name: "Night Owl", icon: Star, earned: true, color: "text-purple-400 bg-purple-500/10" },
  { name: "Top 10%", icon: GraduationCap, earned: false, color: "text-zinc-600 bg-zinc-800" },
];

export default function LearningPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 px-4 h-14 flex items-center justify-between max-w-3xl mx-auto w-full">
        <Link href="/showcase" className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm">
          <ChevronLeft className="h-4 w-4" /> Back
        </Link>
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-indigo-400" />
          <span className="font-bold">LearnHub</span>
        </div>
        <Badge className="bg-indigo-500/20 text-indigo-400 border-none text-xs">
          <Flame className="h-3 w-3 mr-1" /> 12 day streak
        </Badge>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-4 gap-3"
        >
          {[
            { label: "Courses", value: "3", icon: BookOpen },
            { label: "Hours", value: "27.5", icon: Clock },
            { label: "Lessons", value: "45", icon: CheckCircle2 },
            { label: "Badges", value: "3", icon: Trophy },
          ].map((stat) => (
            <Card key={stat.label} className="bg-zinc-900 border-zinc-800">
              <CardContent className="p-3 text-center">
                <stat.icon className="h-4 w-4 mx-auto text-indigo-400 mb-1" />
                <p className="text-lg font-bold">{stat.value}</p>
                <p className="text-[10px] text-zinc-500">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Active Courses */}
        <div>
          <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">My Courses</h3>
          <div className="space-y-3">
            {courses.map((course, i) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className="bg-zinc-900 border-zinc-800 overflow-hidden hover:bg-zinc-800/70 transition-colors cursor-pointer">
                  <CardContent className="p-0">
                    <div className="flex">
                      {/* Course thumbnail */}
                      <div className={`w-28 md:w-36 bg-gradient-to-br ${course.gradient} flex items-center justify-center shrink-0`}>
                        <Play className="h-8 w-8 text-white/80" />
                      </div>
                      <div className="flex-1 p-4 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold text-sm">{course.title}</h4>
                            <p className="text-xs text-zinc-500">{course.instructor}</p>
                          </div>
                          <Badge className={`text-[10px] border-none px-1.5 py-0 ${
                            course.progress === 100
                              ? "bg-green-500/20 text-green-400"
                              : "bg-indigo-500/20 text-indigo-400"
                          }`}>
                            {course.tag}
                          </Badge>
                        </div>

                        {/* Progress bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs text-zinc-500">
                            <span>{course.completed}/{course.lessons} lessons</span>
                            <span>{course.progress}%</span>
                          </div>
                          <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${course.progress}%` }}
                              transition={{ duration: 0.8, delay: i * 0.1 }}
                              className={`h-full rounded-full ${
                                course.progress === 100 ? "bg-green-500" : "bg-indigo-500"
                              }`}
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-3 text-xs text-zinc-500">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {course.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <BarChart3 className="h-3 w-3" /> {course.lessons} lessons
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Up Next */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Up Next</h3>
            <button className="text-xs text-indigo-400 hover:underline">View all</button>
          </div>
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="p-0 divide-y divide-zinc-800">
              {upcomingLessons.map((lesson, i) => (
                <div key={i} className={`flex items-center justify-between px-4 py-3 ${lesson.locked ? "opacity-40" : "hover:bg-zinc-800/50 cursor-pointer"}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      lesson.locked ? "bg-zinc-800" : "bg-indigo-500/10"
                    }`}>
                      {lesson.locked ? (
                        <Lock className="h-3.5 w-3.5 text-zinc-600" />
                      ) : (
                        <Play className="h-3.5 w-3.5 text-indigo-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{lesson.title}</p>
                      <p className="text-xs text-zinc-500">{lesson.course}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-500">{lesson.duration}</span>
                    {!lesson.locked && <Bookmark className="h-3.5 w-3.5 text-zinc-600 hover:text-indigo-400" />}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Badges */}
        <div>
          <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">Badges</h3>
          <div className="grid grid-cols-4 gap-3">
            {badges.map((b) => (
              <div key={b.name} className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border ${
                b.earned ? "border-zinc-800 bg-zinc-900" : "border-zinc-800/50 bg-zinc-900/30 opacity-40"
              }`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${b.color}`}>
                  <b.icon className="h-5 w-5" />
                </div>
                <span className="text-[10px] text-center text-zinc-400 leading-tight">{b.name}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
