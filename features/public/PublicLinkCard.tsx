"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, ImageOff } from "lucide-react";
import type { AffiliateLink } from "@/types/database";
import { Badge } from "@/components/ui/badge";

interface PublicLinkCardProps {
  link: AffiliateLink;
}

/**
 * Read-only affiliate-link card for the public homepage. The whole card is an
 * <a> — tapping it opens the affiliate (Shopee) product in a new tab.
 */
export function PublicLinkCard({ link }: PublicLinkCardProps) {
  const [imgError, setImgError] = useState(false);
  const hasImage = link.image_url && !imgError;

  return (
    <motion.a
      href={link.affiliate_url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      whileHover={{ y: -3, transition: { duration: 0.18 } }}
      className="group glass glow-emerald relative flex flex-col overflow-hidden rounded-2xl transition-shadow hover:shadow-emerald-500/20"
    >
      {/* Product image */}
      <div className="relative h-44 w-full overflow-hidden bg-white/5">
        {hasImage ? (
          // Affiliate image URLs are arbitrary user input from any host, so a
          // plain <img> is used instead of next/image (no remotePatterns needed).
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={link.image_url!}
            alt={link.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <ImageOff className="size-10 text-white/20" />
          </div>
        )}

        {/* Category badge overlay */}
        {link.category && (
          <div className="absolute left-3 top-3">
            <Badge
              variant="secondary"
              className="border border-white/10 bg-black/50 text-xs text-white backdrop-blur-sm"
            >
              {link.category}
            </Badge>
          </div>
        )}

        {/* Hover open affordance */}
        <div className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-black/50 text-white/70 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
          <ExternalLink className="size-3.5" />
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="line-clamp-1 text-sm font-semibold leading-tight text-white">
          {link.title}
        </h3>
        {link.description && (
          <p className="line-clamp-2 text-xs leading-relaxed text-white/50">
            {link.description}
          </p>
        )}
        <span className="mt-1 flex items-center gap-1 text-xs font-medium text-emerald-400">
          <ExternalLink className="size-3" />
          View product
        </span>
      </div>
    </motion.a>
  );
}
