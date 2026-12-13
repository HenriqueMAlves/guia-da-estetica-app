"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/locale-provider";
import { createMeal } from "./actions";
import MealFormDialog from "./meal-form-dialog";

export default function NewMealDialog({ dietId }: { dietId: string }) {
  const { translate } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <MealFormDialog
      open={open}
      onOpenChange={setOpen}
      title={translate("diet.detail.meal.new")}
      description={translate("diet.detail.meal.newDescription")}
      onSave={(formData) => createMeal(dietId, formData)}
      trigger={
        <Button variant="default">
          <Plus className="size-4" />
          {translate("diet.detail.meal.new")}
        </Button>
      }
    />
  );
}
