"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/locale-provider";
import { Meal } from "@/schema/meal";
import { updateMeal } from "./actions";
import MealFormDialog from "./meal-form-dialog";

export default function EditMealDialog({ meal }: { meal: Meal }) {
  const { translate } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <MealFormDialog
      open={open}
      onOpenChange={setOpen}
      title={translate("diet.detail.meal.edit")}
      description={translate("diet.detail.meal.editDescription")}
      meal={meal}
      onSave={(formData) => updateMeal(meal.id, formData)}
      trigger={
        <Button
          variant="ghost"
          size="icon"
          aria-label={`${translate("common.edit")}: ${meal.name}`}
        >
          <Pencil className="size-4" />
        </Button>
      }
    />
  );
}
