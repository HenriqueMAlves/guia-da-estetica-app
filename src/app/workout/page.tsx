import type { Metadata } from "next";
import AlertMessage from "@/components/alert-message";
import PageShell from "@/components/page-shell";
import { getTranslations } from "@/i18n/server";
import { sortByWeekday } from "../dashboard/_components/week";
import WorkoutBoard from "./_components/workout-board";
import { getWorkoutByUserId } from "./actions";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { translate } = await getTranslations();
  return { title: translate("workout.title") };
}

export default async function WorkoutPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const { translate } = await getTranslations();
  const isCarousel = (await searchParams).view !== "list";
  const workoutsResponse = await getWorkoutByUserId();

  return (
    <PageShell title={translate("workout.title")}>
      {workoutsResponse.status !== "success" ? (
        <AlertMessage>{workoutsResponse.message}</AlertMessage>
      ) : (
        <WorkoutBoard
          workouts={sortByWeekday(workoutsResponse.data ?? [])}
          isCarousel={isCarousel}
        />
      )}
    </PageShell>
  );
}
