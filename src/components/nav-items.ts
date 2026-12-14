import { Dumbbell, LayoutDashboard, Ruler, Utensils } from "lucide-react";

export const NAV_ITEMS = [
  { href: "/dashboard", label: "dashboard.title", icon: LayoutDashboard },
  { href: "/workout", label: "workout.title", icon: Dumbbell },
  { href: "/diet", label: "diet.title", icon: Utensils },
  { href: "/body-metrics", label: "bodyMetrics.title", icon: Ruler },
] as const;

// /diet-detail também faz parte da seção /diet
export const isActivePath = (pathname: string, href: string) =>
  pathname === href ||
  pathname.startsWith(`${href}/`) ||
  pathname.startsWith(`${href}-`);
