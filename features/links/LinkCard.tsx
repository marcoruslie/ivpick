"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Copy,
  Check,
  Pencil,
  Trash2,
  ImageOff,
} from "lucide-react";
import { toast } from "sonner";
import type { AffiliateLink } from "@/types/database";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LinkDialog } from "@/features/links/LinkDialog";
import { DeleteLinkDialog } from "@/features/links/DeleteLinkDialog";

interface LinkCardProps {
  link: AffiliateLink;
  /** userId is needed by LinkDialog for create/update */
  userId: string;
  onChanged: () => void;
}

export function LinkCard({ link, userId, onChanged }: LinkCardProps) {
  const { copied, copy } = useCopyToClipboard();
  const [imgError, setImgError] = useState(false);

  async function handleCopy() {
    const ok = await copy(link.affiliate_url);
    if (ok) toast.success("Affiliate URL copied!");
    else toast.error("Could not copy URL.");
  }

  const hasImage = link.image_url && !imgError;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      whileHover={{ y: -3, transition: { duration: 0.18 } }}
      className="group glass glow-emerald relative flex flex-col overflow-hidden rounded-2xl transition-shadow hover:shadow-emerald-500/20"
    >
      {/* Product image */}
      <div className="relative h-40 w-full overflow-hidden bg-white/5">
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
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-col gap-1">
          <h3 className="line-clamp-1 text-sm font-semibold leading-tight text-white">
            {link.title}
          </h3>
          {link.description && (
            <p className="line-clamp-2 text-xs leading-relaxed text-white/50">
              {link.description}
            </p>
          )}
        </div>

        {/* Clicks */}
        <p className="text-xs text-white/30">
          {link.clicks_count}{" "}
          {link.clicks_count === 1 ? "click" : "clicks"}
        </p>

        {/* Action row */}
        <div className="mt-auto flex items-center gap-1.5">
          {/* Visit */}
          <Button
            size="sm"
            variant="ghost"
            className="h-8 gap-1.5 px-2 text-xs text-white/60 hover:bg-white/5 hover:text-white"
            onClick={() => window.open(link.affiliate_url, "_blank", "noopener,noreferrer")}
          >
            <ExternalLink className="size-3" />
            Visit
          </Button>

          {/* Copy */}
          <Button
            size="sm"
            variant="ghost"
            className="h-8 gap-1.5 px-2 text-xs text-white/60 hover:bg-white/5 hover:text-white"
            onClick={handleCopy}
          >
            <motion.span
              key={copied ? "check" : "copy"}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-1.5"
            >
              {copied ? (
                <>
                  <Check className="size-3 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="size-3" />
                  Copy
                </>
              )}
            </motion.span>
          </Button>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Edit */}
          <LinkDialog
            mode="edit"
            userId={userId}
            link={link}
            onSaved={onChanged}
            trigger={
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 text-white/40 hover:bg-white/5 hover:text-white"
                aria-label="Edit link"
              >
                <Pencil className="size-3.5" />
              </Button>
            }
          />

          {/* Delete */}
          <DeleteLinkDialog
            link={link}
            onDeleted={onChanged}
            trigger={
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 text-white/40 hover:bg-red-500/10 hover:text-red-400"
                aria-label="Delete link"
              >
                <Trash2 className="size-3.5" />
              </Button>
            }
          />
        </div>
      </div>
    </motion.div>
  );
}
