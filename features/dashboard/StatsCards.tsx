"use client";

import { motion } from "framer-motion";
import { Link2, MousePointerClick, Eye, Tag } from "lucide-react";

interface StatsCardsProps {
  totalLinks: number;
  totalClicks: number;
  profileVisits: number;
  topCategory: string;
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45 },
  }),
};

const STATS = (props: StatsCardsProps) => [
  {
    icon: Link2,
    label: "Total Links",
    value: props.totalLinks,
    description: "Affiliate links created",
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/10",
    accent: "from-emerald-400/20 to-transparent",
  },
  {
    icon: MousePointerClick,
    label: "Total Clicks",
    value: props.totalClicks,
    description: "Clicks across all links",
    iconColor: "text-sky-400",
    iconBg: "bg-sky-500/10",
    accent: "from-sky-400/20 to-transparent",
  },
  {
    icon: Eye,
    label: "Profile Visits",
    value: props.profileVisits,
    description: "Public profile views",
    iconColor: "text-violet-400",
    iconBg: "bg-violet-500/10",
    accent: "from-violet-400/20 to-transparent",
  },
  {
    icon: Tag,
    label: "Top Category",
    value: props.topCategory,
    description: "Most used category",
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/10",
    accent: "from-amber-400/20 to-transparent",
  },
] as const;

export function StatsCards(props: StatsCardsProps) {
  const stats = STATS(props);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="glass relative overflow-hidden rounded-2xl p-5 transition-shadow hover:shadow-lg hover:shadow-black/30"
          >
            {/* Gradient top-right accent */}
            <div
              className={`pointer-events-none absolute -right-4 -top-4 size-24 rounded-full bg-gradient-to-bl ${stat.accent} blur-2xl`}
            />

            <div className="relative flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-white/40">
                  {stat.label}
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-white/30">{stat.description}</p>
              </div>

              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${stat.iconBg} ring-1 ring-white/5`}
              >
                <Icon className={`size-5 ${stat.iconColor}`} />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
