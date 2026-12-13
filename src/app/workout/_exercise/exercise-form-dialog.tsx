"use client";

import { FormEvent, ReactNode, useState, useTransition } from "react";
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
import { IStandardApiResponse } from "@/lib/api";
import { Exercise } from "@/schema/exercise";

const FIELDS = [
  { name: "name", label: "workout.columns.name" },
  { name: "type", label: "workout.columns.type" },
  { name: "sets", label: "workout.columns.sets" },
  { name: "reps", label: "workout.columns.reps" },
  { name: "rest_time", label: "workout.columns.restTime" },
  { name: "observation", label: "workout.form.observation" },
] as const;

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // Diferencia os ids dos campos, já que há vários diálogos na mesma página
  formId: string;
  title: string;
  description: string;
  errorMessage: string;
  exercise?: Exercise;
  trigger?: ReactNode;
  onSave: (formData: FormData) => Promise<IStandardApiResponse<Exercise>>;
};

export default function ExerciseFormDialog({
  open,
  onOpenChange,
  formId,
  title,
  description,
  errorMessage,
  exercise,
  trigger,
  onSave,
}: Props) {
  const { translate } = useI18n();
  const [hasError, setHasError] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleOpenChange(nextOpen: boolean) {
    onOpenChange(nextOpen);
    setHasError(false);
  }

  // onSubmit em vez de action: assim o que foi digitado não se perde em caso de erro
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const response = await onSave(formData);
      if (response.status === "success") handleOpenChange(false);
      else setHasError(true);
    });
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {FIELDS.map((field) => {
            const id = `${field.name}-${formId}`;

            return (
              <div key={field.name} className="space-y-2">
                <Label htmlFor={id}>{translate(field.label)}</Label>
                <Input
                  id={id}
                  name={field.name}
                  defaultValue={exercise?.[field.name] ?? ""}
                  {...(field.name === "rest_time"
                    ? { type: "number", min: 0, step: 1 }
                    : { required: field.name !== "observation" })}
                />
              </div>
            );
          })}

          {hasError && (
            <p role="alert" className="text-sm text-destructive">
              {errorMessage}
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
