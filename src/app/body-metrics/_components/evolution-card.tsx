"use client";

import { useEffect, useRef, useState } from "react";
import {
  Card,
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

export default function EvolutionCard({ metrics }: { metrics: BodyMetrics[] }) {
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
      <CardHeader>
        <CardTitle>{translate("bodyMetrics.chart.title")}</CardTitle>
        <CardDescription>
          {translate("bodyMetrics.chart.description")}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div ref={containerRef} className="min-h-24 space-y-4">
          {points.length === 0 && (
            <p className="py-8 text-center text-muted-foreground">
              {translate("bodyMetrics.chart.empty")}
            </p>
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
