import { cn } from "@/lib/utils";

const TOOLTIP_WIDTH = 200;
const GAP = 12;

type Props = {
  title: string;
  rows: { key: string; label: string; value: string; colorClass: string }[];
  x: number;
  chartWidth: number;
};

export default function ChartTooltip({ title, rows, x, chartWidth }: Props) {
  const overflows = x + GAP + TOOLTIP_WIDTH > chartWidth;
  const left = overflows ? Math.max(0, x - GAP - TOOLTIP_WIDTH) : x + GAP;

  return (
    <div
      role="status"
      className="pointer-events-none absolute top-12 z-10 space-y-1.5 rounded-lg bg-popover p-3 text-xs text-popover-foreground shadow-lg ring-1 ring-foreground/10"
      style={{ width: TOOLTIP_WIDTH, left }}
    >
      <p className="opacity-70">{title}</p>
      {rows.map(({ key, label, value, colorClass }) => (
        <p key={key} className="flex items-center gap-2">
          <span
            className={cn("h-0.5 w-3 rounded-full bg-current", colorClass)}
          />
          <span className="opacity-70">{label}</span>
          <strong className="ml-auto whitespace-nowrap">{value}</strong>
        </p>
      ))}
    </div>
  );
}
