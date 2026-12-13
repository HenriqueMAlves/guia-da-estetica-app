"use client";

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
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-foreground/10 [&>th]:py-2 [&>th]:font-medium">
              <th>{translate("bodyMetrics.chart.date")}</th>
              <th>{translate("bodyMetrics.fields.weight")}</th>
              <th>{translate("bodyMetrics.fields.bodyFat")}</th>
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {[...points].reverse().map((point) => (
              <tr
                key={point.id}
                className="border-b border-foreground/10 last:border-0 [&>td]:py-2"
              >
                <td>{date.format(point.date)}</td>
                <td>{number.format(point.weight)} kg</td>
                <td>
                  {point.bodyFat === null
                    ? "—"
                    : `${number.format(point.bodyFat)} %`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
