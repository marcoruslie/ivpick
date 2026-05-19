import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { getAllAffiliateLinks } from "@/services/links";
import { GradientBackground } from "@/components/shared/GradientBackground";
import { PublicLinksView } from "@/features/public/PublicLinksView";

export const metadata: Metadata = {
  title: "Affiliate Show Off — My Picks",
  description: "Handpicked affiliate products — tap any card to shop.",
};

/**
 * Public homepage — shows every affiliate link in the database.
 * In this single-owner app, those are the owner's links. Open to everyone;
 * the owner manages links via /login → /dashboard.
 */
export default async function HomePage() {
  const supabase = await createClient();
  const links = await getAllAffiliateLinks(supabase);

  return (
    <>
      <GradientBackground />
      <PublicLinksView links={links} />
    </>
  );
}
