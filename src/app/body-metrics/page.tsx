import type { Metadata } from "next";
import AlertMessage from "@/components/alert-message";
import PageShell from "@/components/page-shell";
import { getTranslations } from "@/i18n/server";
import AverageSummary from "./_components/average-summary";
import BodyMetricsForm from "./_components/body-metrics-form";
import EvolutionCard from "./_components/evolution-card";
import { getBodyMetricsAverage, getBodyMetricsByUserId } from "./actions";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { translate } = await getTranslations();
  return { title: translate("bodyMetrics.title") };
}

export default async function BodyMetricsPage() {
  const { translate } = await getTranslations();
  const [metricsResponse, averageResponse] = await Promise.all([
    getBodyMetricsByUserId(),
    getBodyMetricsAverage(),
  ]);
  const metrics = metricsResponse.data ?? [];

  return (
    <PageShell title={translate("bodyMetrics.title")}>
      {metricsResponse.status !== "success" ? (
        <AlertMessage>{metricsResponse.message}</AlertMessage>
      ) : (
        <>
          {metrics.length > 0 && averageResponse.data && (
            <AverageSummary average={averageResponse.data} />
          )}
          <BodyMetricsForm latest={metrics.at(-1)} />
          <EvolutionCard metrics={metrics} />
        </>
      )}
    </PageShell>
  );
}
