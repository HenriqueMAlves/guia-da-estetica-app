"use client";

import { FormEvent, useState, useTransition } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/i18n/locale-provider";
import { createExercise } from "./actions";

const FIELDS = [
  { name: "name", label: "workout.columns.name" },
  { name: "type", label: "workout.columns.type" },
  { name: "sets", label: "workout.columns.sets" },
  { name: "reps", label: "workout.columns.reps" },
  { name: "rest_time", label: "workout.columns.restTime" },
  { name: "observation", label: "workout.form.observation" },
] as const;

export default function NewExerciseDialog({
  workoutId,
}: {
  workoutId: string;
}) {
  const { translate } = useI18n();
  const [open, setOpen] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    setHasError(false);
  }

  // onSubmit em vez de action: assim o que foi digitado não se perde em caso de erro
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const response = await createExercise(formData);
      if (response.status === "success") handleOpenChange(false);
      else setHasError(true);
    });
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="mx-(--card-spacing) flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 border border-dashed border-primary font-bold text-muted-foreground hover:bg-accent hover:text-popover-foreground"
        >
          <Plus className="size-4" />
          {translate("workout.newExercise.submit")}
        </button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{translate("workout.newExercise.submit")}</DialogTitle>
          <DialogDescription>
            {translate("workout.newExercise.description")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="hidden" name="workoutId" value={workoutId} />

          {FIELDS.map((field) => {
            // O carrossel mantém um diálogo por folha, então o id inclui a folha
            const id = `${field.name}-${workoutId}`;

            return (
              <div key={field.name} className="space-y-2">
                <Label htmlFor={id}>{translate(field.label)}</Label>
                <Input
                  id={id}
                  name={field.name}
                  {...(field.name === "rest_time"
                    ? { type: "number", min: 0, step: 1 }
                    : { required: field.name !== "observation" })}
                />
              </div>
            );
          })}

          {hasError && (
            <p role="alert" className="text-sm text-destructive">
              {translate("workout.newExercise.error")}
            </p>
          )}

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                {translate("workout.form.discard")}
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isPending}>
              {translate("workout.form.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
