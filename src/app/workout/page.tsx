import { getTranslations } from "@/i18n/server";
import { getWorkoutByUserId, logout } from "./actions";
import DefaultHeader from "@/components/default-header";
import { Card } from "@/components/ui/card";
import ButtonListCarousel from "./_components/button-list-carousel";
import NewWorkoutDialog from "./_components/new-workout-dialog";
import WorkoutBoard from "./_components/workout-board";

export const instant = false;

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

      {workoutsResponse.status !== "success" ? (
        <Card>
          <p role="alert" className="p-6 text-sm text-destructive">
            {workoutsResponse.message}
          </p>
        </Card>
      ) : (
        <WorkoutBoard
          workouts={workouts}
          isCarousel={isCarousel}
          deleteLabel={translate("workout.deleteSelectedSheets")}
          toolbar={
            <>
              <ButtonListCarousel listCarouselText={listCarouselText} />
              <NewWorkoutDialog />
            </>
          }
        />
      )}
    </main>
  );
}
