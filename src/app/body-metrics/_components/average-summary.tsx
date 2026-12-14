import { MoveHorizontal, Percent, Ruler, Scale } from "lucide-react";
import { Card } from "@/components/ui/card";
import { getTranslations } from "@/i18n/server";
import { BodyMetricsAverage } from "@/schema/body-metrics";

const TILES = [
  { key: "bodyFat", unit: "%", icon: Percent },
  { key: "weight", unit: "kg", icon: Scale },
  { key: "waist", unit: "cm", icon: MoveHorizontal },
  { key: "neck", unit: "cm", icon: MoveHorizontal },
  { key: "hip", unit: "cm", icon: MoveHorizontal },
  { key: "height", unit: "cm", icon: Ruler },
] as const;

export default async function AverageSummary({
  average,
}: {
  average: BodyMetricsAverage;
}) {
  const { translate, locale } = await getTranslations();
  const format = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

  return (
    <section aria-labelledby="average-title" className="space-y-3">
      <h2
        id="average-title"
        className="text-sm font-medium text-muted-foreground"
      >
        {translate("bodyMetrics.average.title")}
      </h2>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {TILES.map(({ key, unit, icon: Icon }) => {
          const value = average[key];

          return (
            <Card key={key} className="justify-between gap-2 px-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand">
                  <Icon className="size-4" />
                </span>
                {translate(`bodyMetrics.fields.${key}`)}
              </div>
              <p className="text-2xl font-semibold">
                {value == null ? "—" : format.format(value)}
                {value != null && (
                  <span className="ml-1 text-sm font-normal text-muted-foreground">
                    {unit}
                  </span>
                )}
              </p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
