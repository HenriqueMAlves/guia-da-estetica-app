"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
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
        <Button
          variant="outline"
          className="w-full border-dashed text-muted-foreground"
        >
          <Plus className="size-4" />
          {translate("diet.detail.food.new")}
        </Button>
      }
    />
  );
}
