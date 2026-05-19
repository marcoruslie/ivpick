"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Link2,
  BarChart3,
  Globe,
  Settings,
  ChevronLeft,
  ChevronRight,
  Menu,
  type LucideIcon,
} from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { SIDEBAR_ITEMS } from "@/utils/constants";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

// Map icon string names → actual Lucide components
const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  Link2,
  BarChart3,
  Globe,
  Settings,
};

function NavItems({
  collapsed = false,
  onNavigate,
}: {
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 px-3">
      {SIDEBAR_ITEMS.map((item) => {
        const Icon = ICON_MAP[item.icon] ?? LayoutDashboard;
        const isActive =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
              isActive
                ? "text-white"
                : "text-white/50 hover:text-white/80",
              collapsed && "justify-center px-2",
            )}
          >
            {/* Active indicator with Framer Motion layoutId */}
            {isActive && (
              <motion.div
                layoutId="sidebar-active"
                className="absolute inset-0 rounded-xl bg-emerald-500/15 ring-1 ring-emerald-500/30"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}

            {/* Hover background for non-active */}
            <div className="absolute inset-0 rounded-xl bg-white/0 transition-colors group-hover:bg-white/5" />

            {/* Icon */}
            <Icon
              className={cn(
                "relative z-10 size-4 shrink-0 transition-colors",
                isActive ? "text-emerald-400" : "text-white/40 group-hover:text-white/60",
              )}
            />

            {/* Label — hidden when collapsed */}
            <AnimatePresence initial={false}>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 overflow-hidden whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Emerald dot for active when collapsed */}
            {collapsed && isActive && (
              <motion.div
                layoutId="sidebar-dot"
                className="absolute right-1 top-1 size-1.5 rounded-full bg-emerald-400"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

// ── Desktop sidebar ──────────────────────────────────────────────────────────

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* ── Mobile off-canvas drawer (trigger is inside the Sheet below) ── */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger
          className="fixed left-4 top-4 z-50 flex size-9 items-center justify-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none md:hidden"
          aria-label="Open navigation"
        >
          <Menu className="size-5" />
        </SheetTrigger>
        <SheetContent
          side="left"
          className="w-64 border-white/10 bg-[oklch(0.12_0_0)] p-0"
        >
          <div className="flex h-full flex-col">
            {/* Logo */}
            <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
              <Logo />
            </div>

            {/* Nav */}
            <div className="flex-1 overflow-y-auto py-4">
              <NavItems onNavigate={() => setMobileOpen(false)} />
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* ── Desktop sidebar ── */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 256 }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        className="fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-white/10 bg-[oklch(0.12_0_0)] md:flex"
      >
        {/* Logo header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-4">
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Logo />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Collapse toggle */}
          <button
            onClick={() => setCollapsed((c) => !c)}
            className={cn(
              "flex size-8 shrink-0 items-center justify-center rounded-lg text-white/40 transition-colors hover:bg-white/5 hover:text-white/70",
              collapsed && "mx-auto",
            )}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="size-4" />
            ) : (
              <ChevronLeft className="size-4" />
            )}
          </button>
        </div>

        {/* Nav items */}
        <div className="flex-1 overflow-y-auto py-4">
          <NavItems collapsed={collapsed} />
        </div>

        {/* Bottom gradient fade */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[oklch(0.12_0_0)] to-transparent" />
      </motion.aside>
    </>
  );
}
