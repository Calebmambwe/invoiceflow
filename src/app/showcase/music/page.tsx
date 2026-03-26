"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Play, Pause, SkipBack, SkipForward, Shuffle, Repeat,
  Volume2, Heart, ListMusic, Mic2, Radio, Library, Home,
  Search, ChevronLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const playlist = [
  { id: 1, title: "Midnight City", artist: "M83", album: "Hurry Up, We're Dreaming", duration: "4:03", cover: "from-purple-500 to-pink-500" },
  { id: 2, title: "Tadow", artist: "Masego & FKJ", album: "Tadow Single", duration: "5:46", cover: "from-amber-500 to-orange-500" },
  { id: 3, title: "Electric Feel", artist: "MGMT", album: "Oracular Spectacular", duration: "3:49", cover: "from-cyan-500 to-blue-500" },
  { id: 4, title: "Redbone", artist: "Childish Gambino", album: "Awaken, My Love!", duration: "5:26", cover: "from-red-500 to-rose-500" },
  { id: 5, title: "The Less I Know", artist: "Tame Impala", album: "Currents", duration: "3:36", cover: "from-emerald-500 to-teal-500" },
  { id: 6, title: "Do I Wanna Know?", artist: "Arctic Monkeys", album: "AM", duration: "4:32", cover: "from-zinc-600 to-zinc-800" },
];

export default function MusicPage() {
  const [currentTrack, setCurrentTrack] = useState(playlist[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [liked, setLiked] = useState<Set<number>>(new Set([1, 4]));
  const [progress, setProgress] = useState(35);

  const toggleLike = (id: number) => {
    setLiked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-zinc-900 flex-col p-4 gap-6 border-r border-zinc-800">
        <Link href="/showcase" className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm">
          <ChevronLeft className="h-4 w-4" /> Back to Showcase
        </Link>
        <div className="space-y-1">
          {[
            { icon: Home, label: "Home" },
            { icon: Search, label: "Search" },
            { icon: Library, label: "Your Library" },
          ].map(({ icon: Icon, label }) => (
            <button key={label} className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
              <Icon className="h-5 w-5" /> {label}
            </button>
          ))}
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 px-3 mb-2">Playlists</p>
          {["Chill Vibes", "Workout Mix", "Late Night", "Focus Flow", "Road Trip"].map((name) => (
            <button key={name} className="w-full text-left px-3 py-1.5 text-sm text-zinc-500 hover:text-zinc-300 transition-colors truncate">
              {name}
            </button>
          ))}
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Now Playing Hero */}
        <div className="flex-1 overflow-y-auto">
          <div className={`bg-gradient-to-b ${currentTrack.cover} to-zinc-950 p-8 pb-16`}>
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 pt-8">
              {/* Album Art */}
              <motion.div
                key={currentTrack.id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`w-56 h-56 md:w-64 md:h-64 rounded-xl bg-gradient-to-br ${currentTrack.cover} shadow-2xl flex items-center justify-center shrink-0`}
              >
                <Mic2 className="h-20 w-20 text-white/30" />
              </motion.div>

              {/* Track Info */}
              <div className="text-center md:text-left space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-white/60">Now Playing</p>
                <motion.h1
                  key={currentTrack.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-4xl md:text-5xl font-bold"
                >
                  {currentTrack.title}
                </motion.h1>
                <p className="text-lg text-white/70">{currentTrack.artist}</p>
                <p className="text-sm text-white/40">{currentTrack.album}</p>
              </div>
            </div>
          </div>

          {/* Track List */}
          <div className="max-w-4xl mx-auto px-8 -mt-8">
            <div className="bg-zinc-900/80 backdrop-blur-lg rounded-xl border border-zinc-800 overflow-hidden">
              <div className="grid grid-cols-[32px_1fr_1fr_60px_40px] gap-4 px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wider border-b border-zinc-800">
                <span>#</span>
                <span>Title</span>
                <span className="hidden sm:block">Album</span>
                <span className="text-right">Time</span>
                <span />
              </div>
              {playlist.map((track, i) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => { setCurrentTrack(track); setIsPlaying(true); }}
                  className={`grid grid-cols-[32px_1fr_1fr_60px_40px] gap-4 px-4 py-3 items-center cursor-pointer transition-colors group ${
                    currentTrack.id === track.id
                      ? "bg-zinc-800/50 text-white"
                      : "hover:bg-zinc-800/30 text-zinc-400"
                  }`}
                >
                  <span className="text-sm">
                    {currentTrack.id === track.id && isPlaying ? (
                      <Radio className="h-4 w-4 text-green-500 animate-pulse" />
                    ) : (
                      i + 1
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className={`text-sm font-medium truncate ${currentTrack.id === track.id ? "text-green-500" : "text-zinc-200"}`}>
                      {track.title}
                    </p>
                    <p className="text-xs text-zinc-500 truncate">{track.artist}</p>
                  </div>
                  <span className="text-sm text-zinc-500 hidden sm:block truncate">{track.album}</span>
                  <span className="text-sm text-right">{track.duration}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleLike(track.id); }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart className={`h-4 w-4 ${liked.has(track.id) ? "fill-green-500 text-green-500" : "text-zinc-500"}`} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Player Bar */}
        <div className="border-t border-zinc-800 bg-zinc-900 px-4 py-3">
          <div className="max-w-6xl mx-auto flex items-center gap-4">
            {/* Track info */}
            <div className="flex items-center gap-3 w-48 shrink-0">
              <div className={`w-10 h-10 rounded bg-gradient-to-br ${currentTrack.cover} shrink-0`} />
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{currentTrack.title}</p>
                <p className="text-xs text-zinc-500 truncate">{currentTrack.artist}</p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex-1 flex flex-col items-center gap-1">
              <div className="flex items-center gap-4">
                <button className="text-zinc-500 hover:text-white"><Shuffle className="h-4 w-4" /></button>
                <button className="text-zinc-400 hover:text-white"><SkipBack className="h-5 w-5" /></button>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="h-9 w-9 rounded-full bg-white flex items-center justify-center hover:scale-105 transition-transform"
                >
                  {isPlaying ? <Pause className="h-5 w-5 text-black" /> : <Play className="h-5 w-5 text-black ml-0.5" />}
                </button>
                <button className="text-zinc-400 hover:text-white"><SkipForward className="h-5 w-5" /></button>
                <button className="text-zinc-500 hover:text-white"><Repeat className="h-4 w-4" /></button>
              </div>
              {/* Progress bar */}
              <div className="w-full max-w-md flex items-center gap-2">
                <span className="text-[10px] text-zinc-500 w-8 text-right">1:24</span>
                <div className="flex-1 h-1 bg-zinc-700 rounded-full overflow-hidden cursor-pointer group"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setProgress(((e.clientX - rect.left) / rect.width) * 100);
                  }}
                >
                  <motion.div
                    className="h-full bg-white group-hover:bg-green-500 rounded-full transition-colors"
                    animate={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-[10px] text-zinc-500 w-8">{currentTrack.duration}</span>
              </div>
            </div>

            {/* Volume */}
            <div className="hidden md:flex items-center gap-2 w-32">
              <Volume2 className="h-4 w-4 text-zinc-500" />
              <div className="flex-1 h-1 bg-zinc-700 rounded-full overflow-hidden">
                <div className="h-full bg-zinc-400 rounded-full" style={{ width: "70%" }} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
