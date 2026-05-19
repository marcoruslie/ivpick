"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, Sparkles } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface HeroSectionProps {
  displayName?: string | null;
  username: string;
  avatarUrl?: string | null;
}

function getInitials(name: string | null | undefined, username: string): string {
  if (name) {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  }
  return username.slice(0, 2).toUpperCase();
}

export function HeroSection({ displayName, username, avatarUrl }: HeroSectionProps) {
  const initials = getInitials(displayName, username);
  const greeting = displayName ?? username;

  // Determine time-of-day greeting
  const hour = new Date().getHours();
  const timeGreeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="glass glow-emerald relative overflow-hidden rounded-2xl p-6 md:p-8"
    >
      {/* Decorative emerald gradient in the corner */}
      <div
        className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.696 0.17 162.48 / 0.15) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Left — avatar + greeting */}
        <div className="flex items-center gap-4">
          <Avatar className="size-14 ring-2 ring-emerald-500/30 ring-offset-2 ring-offset-transparent">
            <AvatarImage src={avatarUrl ?? undefined} alt={greeting} />
            <AvatarFallback className="bg-emerald-500/20 text-base font-bold text-emerald-400">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-emerald-400" />
              <p className="text-sm text-white/50">{timeGreeting}</p>
            </div>
            <h2 className="mt-0.5 text-xl font-bold tracking-tight text-white">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent">
                {greeting}
              </span>
            </h2>
            <p className="mt-0.5 text-sm text-white/40">@{username}</p>
          </div>
        </div>

        {/* Right — primary CTA */}
        <Link
          href="/links"
          className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-medium text-black shadow-lg shadow-emerald-500/25 transition-all hover:bg-emerald-400 hover:shadow-emerald-400/40"
        >
          <Plus className="size-4 transition-transform group-hover:rotate-90" />
          Add Link
        </Link>
      </div>
    </motion.div>
  );
}
