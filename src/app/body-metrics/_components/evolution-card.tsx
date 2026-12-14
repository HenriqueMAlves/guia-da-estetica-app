"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { ChartLine } from "lucide-react";
import EmptyState from "@/components/empty-state";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useI18n } from "@/i18n/locale-provider";
import { calculateBodyFat } from "@/lib/body-fat";
import { BodyMetrics } from "@/schema/body-metrics";
import EvolutionChart from "./evolution-chart";
import EvolutionTable from "./evolution-table";

type Props = {
  metrics: BodyMetrics[];
  action?: ReactNode;
  emptyMessage?: string;
};

export default function EvolutionCard({
  metrics,
  action,
  emptyMessage,
}: Props) {
  const { translate } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.floor(entry.contentRect.width)),
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const points = metrics.map((item) => ({
    id: item.id,
    date: new Date(item.createdAt).getTime(),
    weight: item.weight,
    bodyFat: calculateBodyFat(item),
  }));

  return (
    <Card>
      <CardHeader className="max-sm:grid-cols-1!">
        <CardTitle>{translate("bodyMetrics.chart.title")}</CardTitle>
        <CardDescription>
          {translate("bodyMetrics.chart.description")}
        </CardDescription>
        {action && (
          <CardAction className="max-sm:col-start-1 max-sm:row-start-3 max-sm:justify-self-start">
            {action}
          </CardAction>
        )}
      </CardHeader>

      <CardContent>
        <div ref={containerRef} className="min-h-24 space-y-4">
          {points.length === 0 && (
            <EmptyState
              icon={ChartLine}
              title={emptyMessage ?? translate("bodyMetrics.chart.empty")}
            />
          )}
          {/* Só após medir a largura: as datas dependem do fuso do navegador */}
          {points.length > 0 && width > 0 && (
            <>
              <EvolutionChart points={points} width={width} />
              <EvolutionTable points={points} />
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
