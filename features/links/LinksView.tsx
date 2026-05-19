"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Link2, Plus, SearchX } from "lucide-react";
import type { AffiliateLink } from "@/types/database";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/EmptyState";
import { LinkCard } from "@/features/links/LinkCard";
import { LinkDialog } from "@/features/links/LinkDialog";
import { LinkFilters } from "@/features/links/LinkFilters";

interface LinksViewProps {
  initialLinks: AffiliateLink[];
  userId: string;
}

export function LinksView({ initialLinks, userId }: LinksViewProps) {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");

  function refresh() {
    router.refresh();
  }

  const filtered = useMemo(() => {
    let result = [...initialLinks];

    // Search by title (case-insensitive)
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter((l) => l.title.toLowerCase().includes(q));
    }

    // Category filter
    if (category && category !== "all") {
      result = result.filter((l) => l.category === category);
    }

    // Sort
    result.sort((a, b) => {
      const diff =
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      return sort === "newest" ? -diff : diff;
    });

    return result;
  }, [initialLinks, search, category, sort]);

  const hasLinks = initialLinks.length > 0;
  const hasResults = filtered.length > 0;
  const isFiltering = search.trim() !== "" || category !== "all";

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">My Links</h1>
          <p className="mt-0.5 text-sm text-white/50">
            {initialLinks.length}{" "}
            {initialLinks.length === 1 ? "link" : "links"} total
          </p>
        </div>

        <LinkDialog
          mode="create"
          userId={userId}
          onSaved={refresh}
          trigger={
            <Button className="gap-2 bg-emerald-500 text-black font-semibold hover:bg-emerald-400">
              <Plus className="size-4" />
              Add Link
            </Button>
          }
        />
      </div>

      {/* Filters — only shown when there are links */}
      {hasLinks && (
        <LinkFilters
          search={search}
          onSearch={setSearch}
          category={category}
          onCategory={setCategory}
          sort={sort}
          onSort={setSort}
        />
      )}

      {/* Content */}
      {!hasLinks ? (
        /* Empty state — no links at all */
        <EmptyState
          icon={<Link2 className="size-8" />}
          title="No links yet"
          description="Add your first affiliate link to start building your collection."
          action={
            <LinkDialog
              mode="create"
              userId={userId}
              onSaved={refresh}
              trigger={
                <Button className="gap-2 bg-emerald-500 text-black font-semibold hover:bg-emerald-400">
                  <Plus className="size-4" />
                  Add your first link
                </Button>
              }
            />
          }
        />
      ) : !hasResults ? (
        /* No results state — filters returned nothing */
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass flex flex-col items-center gap-4 rounded-2xl px-8 py-14 text-center"
        >
          <div className="flex size-14 items-center justify-center rounded-2xl bg-white/5 text-white/30">
            <SearchX className="size-7" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white/60">No links match your filters</p>
            <p className="mt-1 text-xs text-white/30">
              Try adjusting your search or category filter.
            </p>
          </div>
          {isFiltering && (
            <Button
              size="sm"
              variant="ghost"
              className="text-xs text-white/40 hover:text-white"
              onClick={() => {
                setSearch("");
                setCategory("all");
              }}
            >
              Clear filters
            </Button>
          )}
        </motion.div>
      ) : (
        /* Links grid */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((link) => (
              <LinkCard
                key={link.id}
                link={link}
                userId={userId}
                onChanged={refresh}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
