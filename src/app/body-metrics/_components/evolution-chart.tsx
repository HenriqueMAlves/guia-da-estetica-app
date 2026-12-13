"use client";

import { KeyboardEvent, PointerEvent, useState } from "react";
import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";
import ChartPanel, { PLOT_LEFT, PLOT_RIGHT } from "./chart-panel";
import { ChartPoint, scaleLinear } from "./chart-scale";
import ChartTooltip from "./chart-tooltip";

const SERIES = [
  { key: "weight", unit: "kg", colorClass: "text-chart-weight" },
  { key: "bodyFat", unit: "%", colorClass: "text-chart-body-fat" },
] as const;

const YEAR = 365 * 24 * 60 * 60 * 1000;

export default function EvolutionChart({
  points,
  width,
}: {
  points: ChartPoint[];
  width: number;
}) {
  const { translate, locale } = useI18n();
  const [activeIndex, setActiveIndex] = useState<number>();

  const start = points[0].date;
  const end = points[points.length - 1].date;
  const x = scaleLinear([start, end], [PLOT_LEFT + 6, width - PLOT_RIGHT]);

  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  const signed = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1,
    signDisplay: "exceptZero",
  });
  const fullDate = new Intl.DateTimeFormat(locale, { dateStyle: "medium" });
  const shortDate = new Intl.DateTimeFormat(
    locale,
    end - start > YEAR
      ? { month: "short", year: "numeric" }
      : { day: "numeric", month: "short" },
  );

  const active = activeIndex === undefined ? undefined : points[activeIndex];
  const activeX = active && x(active.date);

  const tickCount = Math.max(2, Math.min(6, Math.floor(width / 120)));
  const tickDates = Array.from(
    { length: tickCount },
    (_, i) => start + ((end - start) * i) / (tickCount - 1),
  );
  // Períodos curtos repetiriam a mesma data
  const dateTicks = [
    ...new Map(tickDates.map((date) => [shortDate.format(date), date])),
  ];

  function getAnchor(index: number) {
    if (dateTicks.length === 1) return "middle";
    if (index === 0) return "start";
    return index === dateTicks.length - 1 ? "end" : "middle";
  }

  function handlePointer(event: PointerEvent<HTMLDivElement>) {
    const position =
      event.clientX - event.currentTarget.getBoundingClientRect().left;
    const distances = points.map((point) => Math.abs(x(point.date) - position));
    setActiveIndex(distances.indexOf(Math.min(...distances)));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;

    event.preventDefault();
    const lastIndex = points.length - 1;
    setActiveIndex((current = lastIndex) =>
      Math.min(lastIndex, Math.max(0, current + step)),
    );
  }

  return (
    <div
      role="group"
      aria-label={translate("bodyMetrics.chart.title")}
      tabIndex={0}
      onPointerMove={handlePointer}
      onPointerDown={handlePointer}
      onPointerLeave={() => setActiveIndex(undefined)}
      onBlur={() => setActiveIndex(undefined)}
      onKeyDown={handleKeyDown}
      className="relative space-y-4 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {SERIES.map(({ key, unit, colorClass }) => {
        const values = points.flatMap(({ id, date, [key]: value }) =>
          value === null ? [] : [{ id, date, value }],
        );
        if (values.length === 0) return null;

        const label = translate(`bodyMetrics.fields.${key}`);
        const first = values[0];
        const last = values[values.length - 1];
        const changeUnit =
          key === "bodyFat" ? translate("bodyMetrics.chart.points") : unit;

        return (
          <div key={key} className="space-y-2">
            <div className="flex flex-wrap items-center gap-x-3">
              <span className="flex items-center gap-2 font-medium">
                <span
                  className={cn(
                    "h-0.5 w-4 rounded-full bg-current",
                    colorClass,
                  )}
                />
                {label}
              </span>
              <span className="text-xl font-semibold">
                {number.format(last.value)} {unit}
              </span>
              {values.length > 1 && (
                <span className="text-xs text-muted-foreground">
                  {translate("bodyMetrics.chart.change", {
                    value: `${signed.format(last.value - first.value)} ${changeUnit}`,
                    date: fullDate.format(first.date),
                  })}
                </span>
              )}
            </div>
            <ChartPanel
              label={`${label} (${unit})`}
              width={width}
              points={values}
              activeId={active?.id}
              activeX={activeX}
              x={x}
              format={number.format}
              colorClass={colorClass}
            />
          </div>
        );
      })}

      <svg aria-hidden width={width} height={18} className="block">
        {dateTicks.map(([label, date], i) => (
          <text
            key={label}
            x={x(date)}
            y={12}
            textAnchor={getAnchor(i)}
            className="fill-muted-foreground text-[11px]"
          >
            {label}
          </text>
        ))}
      </svg>

      {active && activeX !== undefined && (
        <ChartTooltip
          title={fullDate.format(active.date)}
          x={activeX}
          chartWidth={width}
          rows={SERIES.map(({ key, unit, colorClass }) => ({
            key,
            colorClass,
            label: translate(`bodyMetrics.fields.${key}`),
            value:
              active[key] === null
                ? "—"
                : `${number.format(active[key])} ${unit}`,
          }))}
        />
      )}
    </div>
  );
}
