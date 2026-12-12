import { getTranslations } from "@/i18n/server";
import { getWorkoutByUserId, logout } from "./actions";
import DefaultHeader from "@/components/default-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ButtonListCarousel from "./_components/button-list-carousel";
import { Plus, Trash2 } from "lucide-react";
import CarouselWorkout from "./_components/carousel-workout";
import ListWorkout from "./_components/list-workout";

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

  const workouts = await getWorkoutByUserId();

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
          <Button variant={"default"}>
            <Plus className="size-4" />
            {translate("workout.newSheet")}
          </Button>
          <Button variant={"destructive"}>
            <Trash2 className="size-4" />
            {translate("workout.deleteSelectedSheets")}
          </Button>
        </div>
      </Card>

      <Card className="flex-1">
        <div className="flex-1">
          {isCarousel ? (
            <CarouselWorkout workouts={workouts} />
          ) : (
            <ListWorkout workouts={workouts} />
          )}
        </div>
      </Card>
    </main>
  );
}
