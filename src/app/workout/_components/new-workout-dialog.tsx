"use client";

import { useActionState, useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createWorkout, type CreateWorkoutState } from "../actions";

type Labels = {
  trigger: string;
  description: string;
  title: string;
  weekday: string;
  weekdayPlaceholder: string;
  observation: string;
  save: string;
  discard: string;
  weekdays: { value: string; label: string }[];
};

export default function NewWorkoutDialog({ labels }: { labels: Labels }) {
  const [open, setOpen] = useState(false);

  const [state, formAction, isPending] = useActionState(
    async (prev: CreateWorkoutState, formData: FormData) => {
      const result = await createWorkout(prev, formData);
      if (result?.status === "success") setOpen(false);
      return result;
    },
    null,
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="default">
          <Plus className="size-4" />
          {labels.trigger}
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{labels.trigger}</DialogTitle>
          <DialogDescription>{labels.description}</DialogDescription>
        </DialogHeader>

        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">{labels.title}</Label>
            <Input id="title" name="title" required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="weekday">{labels.weekday}</Label>
            <Select name="weekday" required>
              <SelectTrigger id="weekday" className="w-full">
                <SelectValue placeholder={labels.weekdayPlaceholder} />
              </SelectTrigger>
              <SelectContent>
                {labels.weekdays.map((day) => (
                  <SelectItem key={day.value} value={day.value}>
                    {day.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="observation">{labels.observation}</Label>
            <Input id="observation" name="observation" />
          </div>

          {state && state.status !== "success" && (
            <p role="alert" className="text-sm text-destructive">
              {state.message}
            </p>
          )}

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                {labels.discard}
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isPending}>
              {labels.save}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
