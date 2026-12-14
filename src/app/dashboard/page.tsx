import type { Metadata } from "next";
import PageShell from "@/components/page-shell";
import { getTranslations } from "@/i18n/server";
import { getBodyMetricsByUserId } from "../body-metrics/actions";
import { getDietByUserId } from "../diet/actions";
import { getWorkoutByUserId } from "../workout/actions";
import DietSummary from "./_components/diet-summary";
import EvolutionOverview from "./_components/evolution-overview";
import KpiGrid from "./_components/kpi-grid";
import LoadErrorCard from "./_components/load-error-card";
import WelcomeBanner from "./_components/welcome-banner";
import WorkoutWeek from "./_components/workout-week";
import { getUser } from "./actions";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { translate } = await getTranslations();
  return { title: translate("dashboard.title") };
}

export default async function DashboardPage() {
  const { translate } = await getTranslations();
  const [user, workouts, diets, metrics] = await Promise.all([
    getUser(),
    getWorkoutByUserId(),
    getDietByUserId(),
    getBodyMetricsByUserId(),
  ]);

  return (
    <PageShell title={translate("dashboard.title")}>
      <WelcomeBanner name={user.data?.name.trim().split(" ")[0]} />

      <KpiGrid metrics={metrics} workouts={workouts} />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="min-w-0 *:h-full xl:col-span-2">
          {workouts.status === "success" ? (
            <WorkoutWeek workouts={workouts.data ?? []} />
          ) : (
            <LoadErrorCard title={translate("dashboard.workout.title")} />
          )}
        </div>

        {diets.status === "success" ? (
          <DietSummary diets={diets.data ?? []} />
        ) : (
          <LoadErrorCard title={translate("dashboard.diet.title")} />
        )}
      </div>

      {metrics.status === "success" ? (
        <EvolutionOverview metrics={metrics.data ?? []} />
      ) : (
        <LoadErrorCard title={translate("bodyMetrics.chart.title")} />
      )}
    </PageShell>
  );
}
