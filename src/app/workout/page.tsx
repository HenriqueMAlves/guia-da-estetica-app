import { getTranslations } from "@/i18n/server";
import { getWorkoutByUserId, logout } from "./actions";
import DefaultHeader from "@/components/default-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ButtonListCarousel from "./_components/button-list-carousel";
import { Trash2 } from "lucide-react";
import CarouselWorkout from "./_components/carousel-workout";
import ListWorkout from "./_components/list-workout";
import NewWorkoutDialog from "./_components/new-workout-dialog";

export const instant = false;

const WEEKDAYS = ["seg", "ter", "qua", "qui", "sex", "sab", "dom"] as const;

export default async function WorkoutPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const { translate } = await getTranslations();
  const isCarousel = (await searchParams).view !== "list";

  const listCarouselText = {
    displayList: translate("workout.displayList"),
    displayCarousel: translate("workout.displayCarousel"),
  };

  const newWorkoutLabels = {
    trigger: translate("workout.newSheet"),
    description: translate("workout.form.description"),
    title: translate("workout.form.title"),
    weekday: translate("workout.form.weekday"),
    weekdayPlaceholder: translate("workout.form.weekdayPlaceholder"),
    observation: translate("workout.form.observation"),
    save: translate("workout.form.save"),
    discard: translate("workout.form.discard"),
    weekdays: WEEKDAYS.map((value) => ({
      value,
      label: translate(`workout.weekdays.${value}`),
    })),
  };

  const workoutsResponse = await getWorkoutByUserId();
  const workouts = workoutsResponse.data ?? [];

  return (
    <main className="flex min-h-screen flex-col space-y-6 p-6">
      <header className="flex items-center justify-between">
        <DefaultHeader
          logout={logout}
          logoutPlaceholder={translate("common.logout")}
          title={translate("workout.title")}
        />
      </header>

      <Card>
        <div className="flex gap-2 pl-2 overflow-x-auto">
          <ButtonListCarousel listCarouselText={listCarouselText} />
          <NewWorkoutDialog labels={newWorkoutLabels} />
          <Button variant={"destructive"}>
            <Trash2 className="size-4" />
            {translate("workout.deleteSelectedSheets")}
          </Button>
        </div>
      </Card>

      <Card className="flex-1">
        <div className="flex-1">
          {workoutsResponse.status !== "success" ? (
            <p role="alert" className="p-6 text-sm text-destructive">
              {workoutsResponse.message}
            </p>
          ) : isCarousel ? (
            <CarouselWorkout workouts={workouts} />
          ) : (
            <ListWorkout workouts={workouts} />
          )}
        </div>
      </Card>
    </main>
  );
}
