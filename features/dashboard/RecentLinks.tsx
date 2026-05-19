"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Clock, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/EmptyState";
import type { AffiliateLink } from "@/types/database";

interface RecentLinksProps {
  links: AffiliateLink[];
}

const listVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35 } },
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function RecentLinks({ links }: RecentLinksProps) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Clock className="size-4 text-emerald-400" />
          <h3 className="text-sm font-semibold text-white">Recent Links</h3>
        </div>

        <Link
          href="/links"
          className="text-xs text-white/50 transition-colors hover:text-white"
        >
          View all →
        </Link>
      </div>

      {links.length === 0 ? (
        <EmptyState
          icon={<ExternalLink className="size-7" />}
          title="No links yet"
          description="Add your first affiliate link to start showcasing your products."
          action={
            <Link
              href="/links"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-medium text-black transition-all hover:bg-emerald-400"
            >
              <Plus className="size-4" />
              Add Link
            </Link>
          }
        />
      ) : (
        <motion.ul
          variants={listVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col divide-y divide-white/5"
        >
          {links.map((link) => (
            <motion.li key={link.id} variants={itemVariants}>
              <div className="group flex items-center gap-4 rounded-xl px-2 py-3 transition-colors hover:bg-white/5">
                {/* Thumbnail or placeholder */}
                <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white/5 ring-1 ring-white/10">
                  {link.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={link.image_url}
                      alt={link.title}
                      className="size-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                  ) : (
                    <ExternalLink className="size-4 text-white/30" />
                  )}
                </div>

                {/* Info */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white group-hover:text-emerald-400 transition-colors">
                    {link.title}
                  </p>
                  <p className="mt-0.5 text-xs text-white/40">{formatDate(link.created_at)}</p>
                </div>

                {/* Category badge */}
                {link.category && (
                  <Badge
                    variant="secondary"
                    className="shrink-0 rounded-lg border-white/10 bg-white/5 text-xs text-white/50"
                  >
                    {link.category}
                  </Badge>
                )}
              </div>
            </motion.li>
          ))}
        </motion.ul>
      )}
    </div>
  );
}
