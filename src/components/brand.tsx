"use client";

import { Dumbbell } from "lucide-react";
import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";

export default function Brand({ className }: { className?: string }) {
  const { translate } = useI18n();

  return (
    <span
      className={cn(
        "flex items-center gap-3 text-base font-semibold tracking-tight",
        className,
      )}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-highlight text-highlight-foreground">
        <Dumbbell className="size-5" />
      </span>
      {translate("common.appName")}
    </span>
  );
}
