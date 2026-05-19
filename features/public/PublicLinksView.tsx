"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SearchX, Link2 } from "lucide-react";
import type { AffiliateLink } from "@/types/database";
import { Logo } from "@/components/shared/Logo";
import { EmptyState } from "@/components/shared/EmptyState";
import { Input } from "@/components/ui/input";
import { PublicLinkCard } from "@/features/public/PublicLinkCard";

interface PublicLinksViewProps {
  links: AffiliateLink[];
}

export function PublicLinksView({ links }: PublicLinksViewProps) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return links;
    return links.filter((l) => l.title.toLowerCase().includes(q));
  }, [links, search]);

  const hasLinks = links.length > 0;
  const hasResults = filtered.length > 0;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-4 py-12 sm:px-6">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex flex-col items-center gap-4 text-center"
      >
        <Logo />
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            My Affiliate Picks
          </h1>
          <p className="text-sm text-white/50">
            Handpicked products — tap any card to shop.
          </p>
          {hasLinks && (
            <p className="text-xs text-white/30">
              {links.length} {links.length === 1 ? "product" : "products"}
            </p>
          )}
        </div>
      </motion.header>

      {/* Search */}
      {hasLinks && (
        <div className="relative mx-auto w-full max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/30" />
          <Input
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-white/10 bg-white/5 pl-9 text-white placeholder:text-white/30 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20"
          />
        </div>
      )}

      {/* Content */}
      {!hasLinks ? (
        <EmptyState
          icon={<Link2 className="size-8" />}
          title="No links yet"
          description="Check back soon — new product picks are on the way."
        />
      ) : !hasResults ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass flex flex-col items-center gap-3 rounded-2xl px-8 py-14 text-center"
        >
          <div className="flex size-14 items-center justify-center rounded-2xl bg-white/5 text-white/30">
            <SearchX className="size-7" />
          </div>
          <p className="text-sm font-semibold text-white/60">
            No products match “{search.trim()}”
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((link) => (
              <PublicLinkCard key={link.id} link={link} />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-auto pt-8 text-center">
        <p className="text-xs text-white/25">Built on Affiliate Show Off</p>
      </footer>
    </main>
  );
}
