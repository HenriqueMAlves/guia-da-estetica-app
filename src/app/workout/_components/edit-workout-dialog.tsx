"use client";

import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/locale-provider";
import { DailyWorkout } from "@/schema/workout";
import { updateWorkout } from "../actions";
import WorkoutFormDialog from "./workout-form-dialog";

export default function EditWorkoutDialog({
  workout,
}: {
  workout: DailyWorkout;
}) {
  const { translate } = useI18n();

  return (
    <WorkoutFormDialog
      formId={workout.id}
      title={translate("workout.editSheet.title")}
      description={translate("workout.editSheet.description")}
      workout={workout}
      onSave={(formData) => updateWorkout(workout.id, formData)}
      trigger={
        <Button
          variant="ghost"
          size="icon"
          aria-label={`${translate("common.edit")}: ${workout.title}`}
        >
          <Pencil className="size-4" />
        </Button>
      }
    />
  );
}
