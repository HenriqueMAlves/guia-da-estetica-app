import { Activity, Dumbbell, Percent, Scale } from "lucide-react";
import { getTranslations } from "@/i18n/server";
import { IStandardApiResponse } from "@/lib/api";
import { activeByCreation } from "@/lib/active-items";
import { calculateBodyFat } from "@/lib/body-fat";
import { BodyMetrics } from "@/schema/body-metrics";
import { DailyWorkout } from "@/schema/workout";
import KpiCard from "./kpi-card";

const TREND_SIZE = 10;
const ADULT_AGE = 20;

export default async function KpiGrid({
  metrics,
  workouts,
}: {
  metrics: IStandardApiResponse<BodyMetrics[]>;
  workouts: IStandardApiResponse<DailyWorkout[]>;
}) {
  const { translate, locale } = await getTranslations();
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  const signed = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1,
    signDisplay: "exceptZero",
  });

  const records = metrics.data ?? [];
  const latest = records.at(-1);
  const weights = records.map((item) => item.weight);
  const bodyFats = records
    .map(calculateBodyFat)
    .filter((value) => value !== null);
  const bmi = latest && latest.weight / (latest.height / 100) ** 2;

  const sheets = workouts.data ?? [];
  const trainingDays = new Set(sheets.map((sheet) => sheet.weekday)).size;
  const exerciseCount = sheets.reduce(
    (total, sheet) => total + activeByCreation(sheet.exercises).length,
    0,
  );

  const metricsFallback = translate(
    metrics.status === "success"
      ? "dashboard.kpi.noMetrics"
      : "dashboard.loadError",
  );

  function getChange(values: number[], unit: string) {
    if (values.length === 0) return metricsFallback;
    if (values.length === 1) return translate("dashboard.kpi.firstRecord");

    const change = values[values.length - 1] - values[values.length - 2];
    return translate("dashboard.kpi.change", {
      value: `${signed.format(change)} ${unit}`,
    });
  }

  function getBmiDetail() {
    if (!latest) return metricsFallback;
    return translate(
      latest.age >= ADULT_AGE
        ? "dashboard.kpi.bmiReference"
        : "dashboard.kpi.bmiFormula",
    );
  }

  const format = (value?: number) =>
    value === undefined ? undefined : number.format(value);

  return (
    <section
      aria-label={translate("dashboard.kpi.label")}
      className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4"
    >
      <KpiCard
        href="/body-metrics"
        icon={Scale}
        label={translate("bodyMetrics.fields.weight")}
        value={format(weights.at(-1))}
        unit="kg"
        detail={getChange(weights, "kg")}
        trend={{
          values: weights.slice(-TREND_SIZE),
          colorClass: "text-chart-weight",
        }}
      />
      <KpiCard
        href="/body-metrics"
        icon={Percent}
        label={translate("bodyMetrics.fields.bodyFat")}
        value={format(bodyFats.at(-1))}
        unit="%"
        detail={getChange(bodyFats, translate("bodyMetrics.chart.points"))}
        trend={{
          values: bodyFats.slice(-TREND_SIZE),
          colorClass: "text-chart-body-fat",
        }}
      />
      <KpiCard
        href="/body-metrics"
        icon={Activity}
        label={translate("dashboard.kpi.bmi")}
        value={format(bmi)}
        detail={getBmiDetail()}
      />
      <KpiCard
        href="/workout"
        icon={Dumbbell}
        label={translate("dashboard.kpi.trainingDays")}
        value={workouts.status === "success" ? String(trainingDays) : undefined}
        unit={translate("dashboard.kpi.perWeek")}
        detail={
          workouts.status === "success"
            ? translate("dashboard.kpi.exercises", { value: exerciseCount })
            : translate("dashboard.loadError")
        }
      />
    </section>
  );
}
