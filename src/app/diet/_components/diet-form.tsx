"use client";

import { FormEvent, useState, useTransition } from "react";
import AlertMessage from "@/components/alert-message";
import FieldLabel from "@/components/field-label";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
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
        <FieldLabel htmlFor="title">{translate("diet.form.title")}</FieldLabel>
        <Input id="title" name="title" required />
      </div>

      <div className="space-y-2">
        <FieldLabel htmlFor="diet_goal">
          {translate("diet.form.goal")}
        </FieldLabel>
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
          <FieldLabel htmlFor="percent_goal">
            {translate("diet.form.percent")}
          </FieldLabel>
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
        <FieldLabel htmlFor="observation" optional>
          {translate("diet.form.observation")}
        </FieldLabel>
        <Input id="observation" name="observation" />
      </div>

      {error && <AlertMessage>{error}</AlertMessage>}

      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">
            {translate("diet.form.discard")}
          </Button>
        </DialogClose>
        <Button type="submit" isLoading={isPending}>
          {translate("diet.form.save")}
        </Button>
      </DialogFooter>
    </form>
  );
}
