"use client";

import Link from "next/link";
import { GalleryHorizontal, List } from "lucide-react";
import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";

const VIEWS = [
  {
    key: "carousel",
    label: "workout.displayCarousel",
    icon: GalleryHorizontal,
  },
  { key: "list", label: "workout.displayList", icon: List },
] as const;

export default function ButtonListCarousel({
  isCarousel,
}: {
  isCarousel: boolean;
}) {
  const { translate } = useI18n();
  const current = isCarousel ? "carousel" : "list";

  return (
    <div
      role="group"
      aria-label={translate("workout.viewMode")}
      className="flex gap-1 rounded-lg border bg-card p-1"
    >
      {VIEWS.map(({ key, label, icon: Icon }) => (
        <Link
          key={key}
          href={`/workout?view=${key}`}
          aria-current={key === current || undefined}
          className={cn(
            "flex h-7 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
            key === current && "bg-secondary text-secondary-foreground",
          )}
        >
          <Icon className="size-4" />
          {translate(label)}
        </Link>
      ))}
    </div>
  );
}
