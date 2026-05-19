import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/services/profiles";
import { getLinks } from "@/services/links";
import { HeroSection } from "@/features/dashboard/HeroSection";
import { StatsCards } from "@/features/dashboard/StatsCards";
import { QuickActions } from "@/features/dashboard/QuickActions";
import { RecentLinks } from "@/features/dashboard/RecentLinks";

export const metadata = {
  title: "Dashboard — Affiliate Show Off",
};

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [profile, links] = await Promise.all([
    getProfile(supabase, user.id),
    getLinks(supabase, user.id),
  ]);

  // Compute stats
  const totalLinks = links.length;
  const totalClicks = links.reduce((sum, l) => sum + (l.clicks_count ?? 0), 0);
  const profileVisits = 0; // Phase 2

  // Find top category (most frequent non-null category)
  const categoryCount: Record<string, number> = {};
  for (const link of links) {
    if (link.category) {
      categoryCount[link.category] = (categoryCount[link.category] ?? 0) + 1;
    }
  }
  const topCategory =
    Object.entries(categoryCount).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";

  // Latest 5 links
  const recentLinks = links.slice(0, 5);

  return (
    <div className="flex flex-col gap-8">
      <HeroSection
        displayName={profile?.display_name}
        username={profile?.username ?? user.email ?? "user"}
        avatarUrl={profile?.avatar_url}
      />

      <StatsCards
        totalLinks={totalLinks}
        totalClicks={totalClicks}
        profileVisits={profileVisits}
        topCategory={topCategory}
      />

      <QuickActions />

      <RecentLinks links={recentLinks} />
    </div>
  );
}
