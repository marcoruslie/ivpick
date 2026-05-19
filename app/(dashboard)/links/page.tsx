import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { getLinks } from "@/services/links";
import { LinksView } from "@/features/links/LinksView";

export const metadata: Metadata = {
  title: "My Links — Affiliate Show Off",
};

export default async function LinksPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const links = await getLinks(supabase, user.id);

  return <LinksView initialLinks={links} userId={user.id} />;
}
