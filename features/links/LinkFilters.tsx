"use client";

import { Search } from "lucide-react";
import { CATEGORIES } from "@/utils/constants";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface LinkFiltersProps {
  search: string;
  onSearch: (value: string) => void;
  category: string;
  onCategory: (value: string) => void;
  sort: "newest" | "oldest";
  onSort: (value: "newest" | "oldest") => void;
}

export function LinkFilters({
  search,
  onSearch,
  category,
  onCategory,
  sort,
  onSort,
}: LinkFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-white/30" />
        <Input
          placeholder="Search links…"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="border-white/10 bg-white/5 pl-9 text-white placeholder:text-white/30 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20"
        />
      </div>

      {/* Category filter */}
      <Select value={category} onValueChange={(v) => onCategory(v ?? "all")}>
        <SelectTrigger className="w-full border-white/10 bg-white/5 text-white sm:w-44 data-placeholder:text-white/30 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20">
          <SelectValue placeholder="All categories" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All categories</SelectItem>
          {CATEGORIES.map((cat) => (
            <SelectItem key={cat} value={cat}>
              {cat}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Sort */}
      <Select value={sort} onValueChange={(v) => onSort((v ?? "newest") as "newest" | "oldest")}>
        <SelectTrigger className="w-full border-white/10 bg-white/5 text-white sm:w-36 data-placeholder:text-white/30 focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="newest">Newest first</SelectItem>
          <SelectItem value="oldest">Oldest first</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
