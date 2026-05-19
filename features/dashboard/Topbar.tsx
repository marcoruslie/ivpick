"use client";

import { usePathname, useRouter } from "next/navigation";
import { LogOut, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { createClient } from "@/lib/supabase/client";
import type { Profile } from "@/types/database";
import { SIDEBAR_ITEMS } from "@/utils/constants";

interface TopbarProps {
  profile: Profile | null;
  email: string;
}

/** Derive a human-readable page title from the current pathname. */
function usePageTitle(): string {
  const pathname = usePathname();

  for (const item of SIDEBAR_ITEMS) {
    if (item.href === "/dashboard" && pathname === "/dashboard") return item.label;
    if (item.href !== "/dashboard" && pathname.startsWith(item.href)) return item.label;
  }

  // Fallback: capitalise the last path segment
  const segment = pathname.split("/").filter(Boolean).pop() ?? "Dashboard";
  return segment.charAt(0).toUpperCase() + segment.slice(1);
}

/** Generate avatar initials from a display name or email. */
function getInitials(name: string | null | undefined, email: string): string {
  if (name) {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  }
  return email.slice(0, 2).toUpperCase();
}

export function Topbar({ profile, email }: TopbarProps) {
  const router = useRouter();
  const pageTitle = usePageTitle();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const initials = getInitials(profile?.display_name, email);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-4 border-b border-white/10 bg-[oklch(0.12_0_0)]/80 px-4 backdrop-blur-xl md:px-8">
      {/* Page title — offset left on mobile to avoid hamburger overlap */}
      <h1 className="ml-10 flex-1 text-base font-semibold tracking-tight text-white md:ml-0">
        {pageTitle}
      </h1>

      {/* User avatar dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger
          className="group flex items-center gap-2 rounded-xl p-1 ring-1 ring-transparent transition-all hover:bg-white/5 hover:ring-white/20 focus-visible:outline-none focus-visible:ring-emerald-500/50"
          aria-label="User menu"
        >
          <Avatar className="size-8">
            <AvatarImage src={profile?.avatar_url ?? undefined} alt={profile?.display_name ?? email} />
            <AvatarFallback className="bg-emerald-500/20 text-xs font-semibold text-emerald-400">
              {initials}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          className="w-56 border-white/10 bg-[oklch(0.15_0_0)] text-white"
        >
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-white">
                {profile?.display_name ?? profile?.username ?? "My Account"}
              </span>
              <span className="truncate text-xs text-white/50">{email}</span>
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator className="bg-white/10" />

          <DropdownMenuItem
            onClick={() => router.push("/settings")}
            className="gap-2 text-white/70 focus:bg-white/10 focus:text-white"
          >
            <User className="size-4" />
            <span>Profile Settings</span>
          </DropdownMenuItem>

          <DropdownMenuSeparator className="bg-white/10" />

          <DropdownMenuItem
            onClick={handleLogout}
            className="gap-2 text-red-400 focus:bg-red-500/10 focus:text-red-400"
          >
            <LogOut className="size-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
