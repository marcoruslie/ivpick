"use client";

import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Copy, Check, ExternalLink, Zap } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

export function QuickActions() {
  const router = useRouter();
  const { copied, copy } = useCopyToClipboard();

  async function handleCopyLink() {
    const success = await copy(window.location.origin);
    if (success) {
      toast.success("Public link copied to clipboard!");
    } else {
      toast.error("Could not copy to clipboard.");
    }
  }

  function handleVisitPage() {
    window.open("/", "_blank");
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
      className="glass rounded-2xl p-5"
    >
      <div className="mb-4 flex items-center gap-2">
        <Zap className="size-4 text-emerald-400" />
        <h3 className="text-sm font-semibold text-white">Quick Actions</h3>
      </div>

      <div className="flex flex-wrap gap-3">
        {/* Add Link */}
        <Button
          onClick={() => router.push("/links")}
          className="gap-2 rounded-xl bg-emerald-500 text-black shadow-md shadow-emerald-500/20 hover:bg-emerald-400 hover:shadow-emerald-400/30"
        >
          <Plus className="size-4" />
          Add Link
        </Button>

        {/* Copy public link */}
        <Button
          variant="outline"
          onClick={handleCopyLink}
          className="gap-2 rounded-xl border-white/15 bg-white/5 text-white hover:bg-white/10 hover:border-white/25"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="check"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-2 text-emerald-400"
              >
                <Check className="size-4" />
                Copied!
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-2"
              >
                <Copy className="size-4" />
                Copy Public Link
              </motion.span>
            )}
          </AnimatePresence>
        </Button>

        {/* Visit public page */}
        <Button
          variant="ghost"
          onClick={handleVisitPage}
          className="gap-2 rounded-xl text-white/60 hover:bg-white/5 hover:text-white"
        >
          <ExternalLink className="size-4" />
          Visit Public Page
        </Button>
      </div>
    </motion.div>
  );
}
