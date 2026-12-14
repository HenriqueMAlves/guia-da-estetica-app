"use client";

import { Table, TableCell, TableHead, TableRow } from "@/components/ui/table";
import { useI18n } from "@/i18n/locale-provider";
import { ChartPoint } from "./chart-scale";

export default function EvolutionTable({ points }: { points: ChartPoint[] }) {
  const { translate, locale } = useI18n();
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium" });

  return (
    <details>
      <summary className="w-fit cursor-pointer text-sm text-muted-foreground hover:text-foreground">
        {translate("bodyMetrics.chart.table")}
      </summary>
      <div className="mt-3 max-h-72 overflow-auto">
        <Table>
          <thead>
            <TableRow>
              <TableHead>{translate("bodyMetrics.chart.date")}</TableHead>
              <TableHead>{translate("bodyMetrics.fields.weight")}</TableHead>
              <TableHead>{translate("bodyMetrics.fields.bodyFat")}</TableHead>
            </TableRow>
          </thead>
          <tbody className="tabular-nums">
            {[...points].reverse().map((point) => (
              <TableRow key={point.id}>
                <TableCell>{date.format(point.date)}</TableCell>
                <TableCell>{number.format(point.weight)} kg</TableCell>
                <TableCell>
                  {point.bodyFat === null
                    ? "—"
                    : `${number.format(point.bodyFat)} %`}
                </TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      </div>
    </details>
  );
}
