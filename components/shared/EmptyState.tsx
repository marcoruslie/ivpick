"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="glass glow-emerald flex flex-col items-center justify-center gap-5 rounded-2xl px-8 py-16 text-center"
    >
      {/* Icon container */}
      <div className="flex size-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20">
        {icon}
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold tracking-tight text-white">{title}</h3>
        <p className="max-w-xs text-sm leading-relaxed text-white/50">{description}</p>
      </div>

      {action && <div className="mt-2">{action}</div>}
    </motion.div>
  );
}
