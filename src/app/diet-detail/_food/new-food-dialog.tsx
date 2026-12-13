"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useI18n } from "@/i18n/locale-provider";
import { createFood } from "./actions";
import FoodFormDialog from "./food-form-dialog";

export default function NewFoodDialog({ mealId }: { mealId: string }) {
  const { translate } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <FoodFormDialog
      open={open}
      onOpenChange={setOpen}
      title={translate("diet.detail.food.new")}
      description={translate("diet.detail.food.newDescription")}
      onSave={(formData) => createFood(mealId, formData)}
      trigger={
        <button
          type="button"
          className="mx-(--card-spacing) flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 border border-dashed border-primary font-bold text-muted-foreground hover:bg-accent hover:text-popover-foreground"
        >
          <Plus className="size-4" />
          {translate("diet.detail.food.new")}
        </button>
      }
    />
  );
}
