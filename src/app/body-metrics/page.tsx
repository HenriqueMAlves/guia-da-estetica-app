import DefaultHeader from "@/components/default-header";
import { Card } from "@/components/ui/card";
import { getTranslations } from "@/i18n/server";
import { logout } from "../dashboard/actions";
import AverageSummary from "./_components/average-summary";
import BodyMetricsForm from "./_components/body-metrics-form";
import EvolutionCard from "./_components/evolution-card";
import { getBodyMetricsAverage, getBodyMetricsByUserId } from "./actions";

export const instant = false;

export default async function BodyMetricsPage() {
  const { translate } = await getTranslations();
  const [metricsResponse, averageResponse] = await Promise.all([
    getBodyMetricsByUserId(),
    getBodyMetricsAverage(),
  ]);
  const metrics = metricsResponse.data ?? [];

  return (
    <main className="flex min-h-screen flex-col space-y-6 p-6">
      <header className="flex items-center justify-between">
        <DefaultHeader
          logout={logout}
          logoutPlaceholder={translate("common.logout")}
          title={translate("bodyMetrics.title")}
        />
      </header>

      {metricsResponse.status !== "success" ? (
        <Card>
          <p role="alert" className="p-6 text-sm text-destructive">
            {metricsResponse.message}
          </p>
        </Card>
      ) : (
        <>
          {metrics.length > 0 && averageResponse.data && (
            <AverageSummary average={averageResponse.data} />
          )}
          <BodyMetricsForm latest={metrics.at(-1)} />
          <EvolutionCard metrics={metrics} />
        </>
      )}
    </main>
  );
}
