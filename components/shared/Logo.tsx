"use client";

import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {/* Icon badge */}
      <div className="relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/30">
        <Sparkles className="size-5 text-black" />
        {/* subtle inner glow */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/10 to-white/20" />
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span className="text-sm font-bold tracking-tight text-white">
          Affiliate
        </span>
        <span className="text-sm font-bold tracking-tight text-emerald-400">
          Show Off
        </span>
      </div>
    </div>
  );
}
