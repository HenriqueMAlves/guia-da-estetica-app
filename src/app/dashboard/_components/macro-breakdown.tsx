"use client";

import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";
import { getNutrition } from "./nutrition";

export default function MacroBreakdown({
  macros,
}: {
  macros: ReturnType<typeof getNutrition>["macros"];
}) {
  const { translate, locale } = useI18n();
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  const percent = new Intl.NumberFormat(locale, { style: "percent" });
  const visible = macros.filter((macro) => macro.share > 0);

  return (
    <div className="space-y-3">
      <div aria-hidden className="flex h-3 gap-0.5">
        {visible.length === 0 && (
          <div className="flex-1 rounded-sm bg-foreground/10" />
        )}
        {visible.map(({ key, share, colorClass }) => (
          <div
            key={key}
            className={cn("min-w-1 rounded-sm transition-all", colorClass)}
            style={{ flexGrow: share, flexBasis: 0 }}
          />
        ))}
      </div>

      <ul className="space-y-1.5">
        {macros.map(({ key, grams, share, colorClass }) => (
          <li key={key} className="flex items-center gap-2">
            <span className={cn("size-2.5 rounded-full", colorClass)} />
            <span className="text-muted-foreground">
              {translate(`dashboard.diet.${key}`)}
            </span>
            <span className="ml-auto font-semibold">
              {number.format(grams)} g
            </span>
            <span className="w-10 text-right text-muted-foreground">
              {percent.format(share)}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">
        {translate("dashboard.diet.shareHint")}
      </p>
    </div>
  );
}
