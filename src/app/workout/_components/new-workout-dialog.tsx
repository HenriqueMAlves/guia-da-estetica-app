"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/locale-provider";
import { createWorkout } from "../actions";
import WorkoutFormDialog from "./workout-form-dialog";

export default function NewWorkoutDialog() {
  const { translate } = useI18n();

  return (
    <WorkoutFormDialog
      formId="new"
      title={translate("workout.newSheet")}
      description={translate("workout.form.description")}
      onSave={createWorkout}
      trigger={
        <Button variant="default">
          <Plus className="size-4" />
          {translate("workout.newSheet")}
        </Button>
      }
    />
  );
}
