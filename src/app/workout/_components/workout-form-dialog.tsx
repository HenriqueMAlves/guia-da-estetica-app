"use client";

import { FormEvent, ReactNode, useState, useTransition } from "react";
import AlertMessage from "@/components/alert-message";
import FieldLabel from "@/components/field-label";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/i18n/locale-provider";
import { IStandardApiResponse } from "@/lib/api";
import { DailyWorkout } from "@/schema/workout";

const WEEKDAYS = ["seg", "ter", "qua", "qui", "sex", "sab", "dom"] as const;

type Props = {
  // Diferencia os ids dos campos, já que há vários diálogos na mesma página
  formId: string;
  title: string;
  description: string;
  workout?: DailyWorkout;
  trigger: ReactNode;
  onSave: (formData: FormData) => Promise<IStandardApiResponse<DailyWorkout>>;
};

export default function WorkoutFormDialog({
  formId,
  title,
  description,
  workout,
  trigger,
  onSave,
}: Props) {
  const { translate } = useI18n();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    setError(undefined);
  }

  // onSubmit em vez de action: assim o que foi digitado não se perde em caso de erro
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const response = await onSave(formData);
      if (response.status === "success") handleOpenChange(false);
      else setError(response.message ?? translate("workout.form.error"));
    });
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <FieldLabel htmlFor={`title-${formId}`}>
              {translate("workout.form.title")}
            </FieldLabel>
            <Input
              id={`title-${formId}`}
              name="title"
              defaultValue={workout?.title}
              required
            />
          </div>

          <div className="space-y-2">
            <FieldLabel htmlFor={`weekday-${formId}`}>
              {translate("workout.form.weekday")}
            </FieldLabel>
            <Select name="weekday" defaultValue={workout?.weekday} required>
              <SelectTrigger id={`weekday-${formId}`} className="w-full">
                <SelectValue
                  placeholder={translate("workout.form.weekdayPlaceholder")}
                />
              </SelectTrigger>
              <SelectContent>
                {WEEKDAYS.map((day) => (
                  <SelectItem key={day} value={day}>
                    {translate(`workout.weekdays.${day}`)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <FieldLabel htmlFor={`observation-${formId}`} optional>
              {translate("workout.form.observation")}
            </FieldLabel>
            <Input
              id={`observation-${formId}`}
              name="observation"
              defaultValue={workout?.observation ?? ""}
            />
          </div>

          {error && <AlertMessage>{error}</AlertMessage>}

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                {translate("workout.form.discard")}
              </Button>
            </DialogClose>
            <Button type="submit" isLoading={isPending}>
              {translate("workout.form.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
