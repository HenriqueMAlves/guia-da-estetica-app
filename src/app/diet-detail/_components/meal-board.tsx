"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/i18n/locale-provider";
import { Meal } from "@/schema/meal";
import { deleteMealList } from "../_meal/actions";
import NewMealDialog from "../_meal/new-meal-dialog";
import CarouselMeal from "./carousel-meal";

export default function MealBoard({
  dietId,
  meals,
}: {
  dietId: string;
  meals: Meal[];
}) {
  const { translate } = useI18n();
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [hasError, setHasError] = useState(false);
  const [isPending, startTransition] = useTransition();

  function toggleSelected(id: string, checked: boolean) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  function handleDelete() {
    startTransition(async () => {
      const response = await deleteMealList([...selectedIds]);
      setSelectedIds(new Set());
      setHasError(response.status !== "success");
    });
  }

  return (
    <>
      <Card>
        <div className="flex gap-2 overflow-x-auto pl-2">
          <NewMealDialog dietId={dietId} />
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={selectedIds.size === 0 || isPending}
          >
            <Trash2 className="size-4" />
            {translate("diet.detail.meal.deleteSelected")}
          </Button>
        </div>
        {hasError && (
          <p role="alert" className="px-4 text-sm text-destructive">
            {translate("diet.detail.meal.deleteError")}
          </p>
        )}
      </Card>

      <Card className="flex-1">
        {meals.length === 0 ? (
          <p className="px-4 text-muted-foreground">
            {translate("diet.detail.meal.empty")}
          </p>
        ) : (
          <CarouselMeal
            meals={meals}
            selectedIds={selectedIds}
            onToggle={toggleSelected}
          />
        )}
      </Card>
    </>
  );
}
