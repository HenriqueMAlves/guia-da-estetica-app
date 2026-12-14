"use client";

import { useState } from "react";
import EvolutionCard from "@/app/body-metrics/_components/evolution-card";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/locale-provider";
import { BodyMetrics } from "@/schema/body-metrics";
import { useToday } from "./use-today";

const DAY = 24 * 60 * 60 * 1000;

const PERIODS = [
  { key: "month", days: 30 },
  { key: "quarter", days: 90 },
  { key: "year", days: 365 },
  { key: "all", days: Infinity },
] as const;

type Period = (typeof PERIODS)[number];

export default function EvolutionOverview({
  metrics,
}: {
  metrics: BodyMetrics[];
}) {
  const { translate } = useI18n();
  const today = useToday();
  const [period, setPeriod] = useState<Period>(PERIODS[3]);

  const since = today ? today.getTime() - period.days * DAY : -Infinity;
  const visible = metrics.filter(
    (item) => new Date(item.createdAt).getTime() >= since,
  );

  return (
    <EvolutionCard
      metrics={visible}
      emptyMessage={
        metrics.length > 0 ? translate("dashboard.period.empty") : undefined
      }
      action={
        <div
          role="group"
          aria-label={translate("dashboard.period.label")}
          className="flex gap-1"
        >
          {PERIODS.map((option) => (
            <Button
              key={option.key}
              size="sm"
              variant={option === period ? "secondary" : "ghost"}
              aria-pressed={option === period}
              onClick={() => setPeriod(option)}
            >
              {translate(`dashboard.period.${option.key}`)}
            </Button>
          ))}
        </div>
      }
    />
  );
}
