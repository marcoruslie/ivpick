import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getProfile } from "@/services/profiles";
import { GradientBackground } from "@/components/shared/GradientBackground";
import { Sidebar } from "@/features/dashboard/Sidebar";
import { Topbar } from "@/features/dashboard/Topbar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const profile = await getProfile(supabase, user.id);

  return (
    <div className="relative min-h-screen bg-background">
      <GradientBackground />

      {/* Sidebar — hidden on mobile, visible on md+ */}
      <Sidebar />

      {/* Main content column — offset by sidebar width on desktop */}
      <div className="flex min-h-screen flex-col md:pl-64 transition-all duration-300">
        <Topbar profile={profile} email={user.email ?? ""} />
        <main className="flex-1 px-4 pb-8 pt-4 md:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
