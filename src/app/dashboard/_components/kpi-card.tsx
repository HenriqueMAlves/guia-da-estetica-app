import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import Sparkline from "./sparkline";

type Props = {
  href: string;
  icon: LucideIcon;
  label: string;
  value?: string;
  unit?: string;
  detail: string;
  trend?: { values: number[]; colorClass: string };
};

export default function KpiCard({
  href,
  icon: Icon,
  label,
  value,
  unit,
  detail,
  trend,
}: Props) {
  return (
    <Link
      href={href}
      className="group rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Card className="h-full gap-3 px-4 transition-all group-hover:-translate-y-0.5 group-hover:shadow-lg group-hover:ring-primary">
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Icon className="size-4" />
          </span>
          {label}
        </div>
        <div className="flex items-end justify-between gap-2">
          <p className="text-3xl font-semibold">
            {value ?? "—"}
            {value && unit && (
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                {unit}
              </span>
            )}
          </p>
          {trend && <Sparkline {...trend} />}
        </div>
        <p className="text-xs text-muted-foreground">{detail}</p>
      </Card>
    </Link>
  );
}
