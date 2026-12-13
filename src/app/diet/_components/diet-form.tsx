"use client";

import { FormEvent, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/i18n/locale-provider";
import { IStandardApiResponse } from "@/lib/api";
import { Diet, DIET_GOALS } from "@/schema/diet";

type Props = {
  onSave: (formData: FormData) => Promise<IStandardApiResponse<Diet>>;
  onSuccess: () => void;
};

// Deve ser renderizado dentro de um Dialog
export default function DietForm({ onSave, onSuccess }: Props) {
  const { translate } = useI18n();
  const [goal, setGoal] = useState("");
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const response = await onSave(formData);
      if (response.status === "success") onSuccess();
      else setError(response.message ?? translate("diet.form.error"));
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">{translate("diet.form.title")}</Label>
        <Input id="title" name="title" required />
      </div>

      <div className="space-y-2">
        <Label htmlFor="diet_goal">{translate("diet.form.goal")}</Label>
        <Select name="diet_goal" value={goal} onValueChange={setGoal} required>
          <SelectTrigger id="diet_goal" className="w-full">
            <SelectValue placeholder={translate("diet.form.goalPlaceholder")} />
          </SelectTrigger>
          <SelectContent>
            {DIET_GOALS.map((value) => (
              <SelectItem key={value} value={value}>
                {translate(`diet.goals.${value}`)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {goal !== "MAINTENANCE" && (
        <div className="space-y-2">
          <Label htmlFor="percent_goal">{translate("diet.form.percent")}</Label>
          <Input
            id="percent_goal"
            name="percent_goal"
            type="number"
            min={0}
            max={100}
            step={1}
            required
          />
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="observation">
          {translate("diet.form.observation")}
        </Label>
        <Input id="observation" name="observation" />
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">
            {translate("diet.form.discard")}
          </Button>
        </DialogClose>
        <Button type="submit" disabled={isPending}>
          {translate("diet.form.save")}
        </Button>
      </DialogFooter>
    </form>
  );
}
