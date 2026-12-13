"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useI18n } from "@/i18n/locale-provider";
import { createExercise } from "./actions";
import ExerciseFormDialog from "./exercise-form-dialog";

export default function NewExerciseDialog({
  workoutId,
}: {
  workoutId: string;
}) {
  const { translate } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <ExerciseFormDialog
      open={open}
      onOpenChange={setOpen}
      formId={workoutId}
      title={translate("workout.newExercise.submit")}
      description={translate("workout.newExercise.description")}
      errorMessage={translate("workout.newExercise.error")}
      onSave={(formData) => {
        formData.set("workoutId", workoutId);
        return createExercise(formData);
      }}
      trigger={
        <button
          type="button"
          className="mx-(--card-spacing) flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 border border-dashed border-primary font-bold text-muted-foreground hover:bg-accent hover:text-popover-foreground"
        >
          <Plus className="size-4" />
          {translate("workout.newExercise.submit")}
        </button>
      }
    />
  );
}
