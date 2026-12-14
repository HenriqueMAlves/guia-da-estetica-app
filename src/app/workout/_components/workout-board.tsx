"use client";

import { useState, useTransition } from "react";
import { Dumbbell } from "lucide-react";
import BoardToolbar from "@/components/board-toolbar";
import EmptyState from "@/components/empty-state";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/i18n/locale-provider";
import { useSelection } from "@/lib/use-selection";
import { DailyWorkout } from "@/schema/workout";
import { deleteWorkoutList } from "../actions";
import ButtonListCarousel from "./button-list-carousel";
import CarouselWorkout from "./carousel-workout";
import ListWorkout from "./list-workout";
import NewWorkoutDialog from "./new-workout-dialog";

type Props = {
  workouts: DailyWorkout[];
  isCarousel: boolean;
};

export default function WorkoutBoard({ workouts, isCarousel }: Props) {
  const { translate } = useI18n();
  const { selectedIds, onToggle, clear } = useSelection();
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      const response = await deleteWorkoutList([...selectedIds]);
      clear();
      setError(response.status === "success" ? undefined : response.message);
    });
  }

  if (workouts.length === 0) {
    return (
      <Card>
        <EmptyState
          icon={Dumbbell}
          title={translate("workout.empty")}
          description={translate("workout.emptyHint")}
        >
          <NewWorkoutDialog />
        </EmptyState>
      </Card>
    );
  }

  const View = isCarousel ? CarouselWorkout : ListWorkout;

  return (
    <>
      <BoardToolbar
        selectedCount={selectedIds.size}
        deleteLabel={translate("workout.deleteSelectedSheets")}
        isDeleting={isPending}
        error={error}
        onDelete={handleDelete}
      >
        <NewWorkoutDialog />
        <ButtonListCarousel isCarousel={isCarousel} />
      </BoardToolbar>

      <View workouts={workouts} selectedIds={selectedIds} onToggle={onToggle} />
    </>
  );
}
