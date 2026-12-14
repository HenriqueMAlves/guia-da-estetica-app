"use client";

import { useState, useTransition } from "react";
import AlertMessage from "@/components/alert-message";
import RowOptions from "@/components/row-options";
import { CardContent } from "@/components/ui/card";
import { Table, TableCell, TableHead, TableRow } from "@/components/ui/table";
import { useI18n } from "@/i18n/locale-provider";
import { Exercise } from "@/schema/exercise";
import { deleteExercise } from "./actions";
import EditExerciseDialog from "./edit-exercise-dialog";
import NewExerciseDialog from "./new-exercise-dialog";

export default function ListExercise({
  workoutId,
  exercises,
}: {
  workoutId: string;
  exercises: Exercise[];
}) {
  const { translate } = useI18n();
  const [editing, setEditing] = useState<Exercise>();
  const [isEditing, setIsEditing] = useState(false);
  const [hasDeleteError, setHasDeleteError] = useState(false);
  const [isDeleting, startTransition] = useTransition();

  function handleDelete(exerciseId: string) {
    startTransition(async () => {
      const response = await deleteExercise(exerciseId);
      setHasDeleteError(response.status !== "success");
    });
  }

  return (
    <CardContent className="space-y-4">
      {exercises.length === 0 ? (
        <p className="py-6 text-center text-muted-foreground">
          {translate("dashboard.workout.noExercises")}
        </p>
      ) : (
        <Table>
          <thead>
            <TableRow>
              <TableHead className="pl-0">
                {translate("workout.columns.name")}
              </TableHead>
              <TableHead className="max-md:hidden">
                {translate("workout.columns.type")}
              </TableHead>
              <TableHead>{translate("workout.columns.sets")}</TableHead>
              <TableHead>{translate("workout.columns.reps")}</TableHead>
              <TableHead className="max-md:hidden">
                {translate("workout.columns.restTime")}
              </TableHead>
              <TableHead className="max-md:hidden">
                {translate("workout.form.observation")}
              </TableHead>
              <TableHead className="w-9 px-0">
                <span className="sr-only">{translate("common.options")}</span>
              </TableHead>
            </TableRow>
          </thead>
          <tbody>
            {exercises.map((exercise) => (
              <TableRow key={exercise.id}>
                <TableCell className="pl-0">
                  <p className="font-medium wrap-anywhere">{exercise.name}</p>
                  <div className="text-xs text-muted-foreground md:hidden">
                    <p>
                      {exercise.type}
                      {exercise.rest_time !== null &&
                        ` · ${translate("workout.columns.restTime")}: ${exercise.rest_time}`}
                    </p>
                    {exercise.observation && <p>{exercise.observation}</p>}
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground max-md:hidden">
                  {exercise.type}
                </TableCell>
                <TableCell className="tabular-nums">{exercise.sets}</TableCell>
                <TableCell className="tabular-nums">{exercise.reps}</TableCell>
                <TableCell className="text-muted-foreground tabular-nums max-md:hidden">
                  {exercise.rest_time ?? "—"}
                </TableCell>
                <TableCell className="max-w-64 text-muted-foreground max-md:hidden">
                  {exercise.observation || "—"}
                </TableCell>
                <TableCell className="px-0">
                  <RowOptions
                    name={exercise.name}
                    disabled={isDeleting}
                    onEdit={() => {
                      setEditing(exercise);
                      setIsEditing(true);
                    }}
                    onDelete={() => handleDelete(exercise.id)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      )}

      {hasDeleteError && (
        <AlertMessage>{translate("workout.deleteExercise.error")}</AlertMessage>
      )}

      <NewExerciseDialog workoutId={workoutId} />

      {editing && (
        <EditExerciseDialog
          exercise={editing}
          open={isEditing}
          onOpenChange={setIsEditing}
        />
      )}
    </CardContent>
  );
}
