"use client";

import { useState } from "react";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useI18n } from "@/i18n/locale-provider";
import { Food } from "@/schema/food";
import EditFoodDialog from "../_food/edit-food-dialog";

export default function FoodOptions({
  food,
  disabled,
  onDelete,
}: {
  food: Food;
  disabled: boolean;
  onDelete: (foodId: string) => void;
}) {
  const { translate } = useI18n();
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="flex justify-end">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="size-8"
            aria-label={translate("diet.detail.options.label")}
          >
            <MoreHorizontal className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setIsEditing(true)}>
            <Pencil className="mr-2 size-4" />
            {translate("diet.detail.options.edit")}
          </DropdownMenuItem>
          <DropdownMenuItem
            className="text-destructive focus:text-destructive"
            disabled={disabled}
            onClick={() => onDelete(food.id)}
          >
            <Trash2 className="mr-2 size-4" />
            {translate("diet.detail.options.delete")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <EditFoodDialog
        food={food}
        open={isEditing}
        onOpenChange={setIsEditing}
      />
    </div>
  );
}
