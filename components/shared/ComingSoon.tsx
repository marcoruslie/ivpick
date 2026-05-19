"use client";

import { Construction } from "lucide-react";
import { motion } from "framer-motion";

interface ComingSoonProps {
  title: string;
}

export function ComingSoon({ title }: ComingSoonProps) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="glass glow-emerald flex flex-col items-center gap-6 rounded-2xl px-12 py-16 text-center"
      >
        {/* Icon */}
        <div className="flex size-20 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20">
          <Construction className="size-10" />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            {title} is coming soon
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-white/50">
            We&apos;re building something great. This feature will be available in
            an upcoming release — stay tuned.
          </p>
        </div>

        {/* Decorative emerald bar */}
        <div className="h-px w-24 bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent" />
      </motion.div>
    </div>
  );
}
