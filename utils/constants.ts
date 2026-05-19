export const CATEGORIES = [
  "Electronics",
  "Fashion",
  "Beauty",
  "Home & Living",
  "Food & Drink",
  "Sports & Outdoors",
  "Books & Media",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const APP_NAME = "Affiliate Show Off";

export const SIDEBAR_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "My Links", href: "/links", icon: "Link2" },
  { label: "Analytics", href: "/analytics", icon: "BarChart3" },
] as const;
