"use client";

import { useI18n } from "@/i18n/locale-provider";
import { Food } from "@/schema/food";
import { updateFood } from "./actions";
import FoodFormDialog from "./food-form-dialog";

export default function EditFoodDialog({
  food,
  open,
  onOpenChange,
}: {
  food: Food;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { translate } = useI18n();

  return (
    <FoodFormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={translate("diet.detail.food.edit")}
      description={translate("diet.detail.food.editDescription")}
      food={food}
      onSave={(formData) => updateFood(food.id, formData)}
    />
  );
}
