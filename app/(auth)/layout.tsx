import { type ReactNode } from "react";
import { GradientBackground } from "@/components/shared/GradientBackground";
import { Logo } from "@/components/shared/Logo";
import { Sparkles, BarChart3, Shield, Zap } from "lucide-react";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Beautiful public profile",
    description: "Showcase your affiliate links on a stunning page your audience will love.",
  },
  {
    icon: BarChart3,
    title: "Track every click",
    description: "See which products perform best with real-time analytics.",
  },
  {
    icon: Shield,
    title: "Trusted by creators",
    description: "Built with security and performance as a foundation.",
  },
  {
    icon: Zap,
    title: "Launch in minutes",
    description: "Add your first link in under 60 seconds. No setup friction.",
  },
];

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-dvh">
      <GradientBackground />

      {/* ───── Left branded panel (hidden on mobile) ───── */}
      <aside className="relative hidden w-[52%] max-w-xl flex-col justify-between overflow-hidden p-12 lg:flex">
        {/* Subtle panel glass surface */}
        <div className="absolute inset-0 border-r border-white/5 bg-white/[0.02]" />

        {/* Emerald glow accent in the corner */}
        <div
          className="pointer-events-none absolute -bottom-40 -left-40 size-96 rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.696 0.17 162.48 / 0.20) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        <div className="relative">
          <Logo />
        </div>

        <div className="relative flex flex-col gap-10">
          {/* Headline */}
          <div>
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-white">
              Turn your links
              <br />
              into a{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent">
                showcase
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/50">
              The premium affiliate link manager built for creators who take
              their audience seriously.
            </p>
          </div>

          {/* Feature list */}
          <ul className="flex flex-col gap-5">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-3.5">
                <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20">
                  <Icon className="size-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="mt-0.5 text-sm text-white/45">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <p className="relative text-xs text-white/25">
          © {new Date().getFullYear()} Affiliate Show Off. All rights reserved.
        </p>
      </aside>

      {/* ───── Right form panel ───── */}
      <main className="flex flex-1 items-center justify-center p-6 sm:p-10">
        {/* Mobile logo */}
        <div className="absolute left-6 top-6 lg:hidden">
          <Logo />
        </div>

        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
