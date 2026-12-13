"use client";

import { useI18n } from "@/i18n/locale-provider";
import { Exercise } from "@/schema/exercise";
import { updateExercise } from "./actions";
import ExerciseFormDialog from "./exercise-form-dialog";

export default function EditExerciseDialog({
  exercise,
  open,
  onOpenChange,
}: {
  exercise: Exercise;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { translate } = useI18n();

  return (
    <ExerciseFormDialog
      open={open}
      onOpenChange={onOpenChange}
      formId={exercise.id}
      title={translate("workout.editExercise.title")}
      description={translate("workout.editExercise.description")}
      errorMessage={translate("workout.editExercise.error")}
      exercise={exercise}
      onSave={(formData) => updateExercise(exercise.id, formData)}
    />
  );
}
