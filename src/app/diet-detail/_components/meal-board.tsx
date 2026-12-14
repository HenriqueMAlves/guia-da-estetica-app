"use client";

import { useState, useTransition } from "react";
import { Utensils } from "lucide-react";
import BoardToolbar from "@/components/board-toolbar";
import EmptyState from "@/components/empty-state";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/i18n/locale-provider";
import { useSelection } from "@/lib/use-selection";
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
  const { selectedIds, onToggle, clear } = useSelection();
  const [hasError, setHasError] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      const response = await deleteMealList([...selectedIds]);
      clear();
      setHasError(response.status !== "success");
    });
  }

  if (meals.length === 0) {
    return (
      <Card>
        <EmptyState
          icon={Utensils}
          title={translate("diet.detail.meal.empty")}
          description={translate("diet.detail.meal.emptyHint")}
        >
          <NewMealDialog dietId={dietId} />
        </EmptyState>
      </Card>
    );
  }

  return (
    <>
      <BoardToolbar
        selectedCount={selectedIds.size}
        deleteLabel={translate("diet.detail.meal.deleteSelected")}
        isDeleting={isPending}
        error={hasError ? translate("diet.detail.meal.deleteError") : undefined}
        onDelete={handleDelete}
      >
        <NewMealDialog dietId={dietId} />
      </BoardToolbar>

      <CarouselMeal
        meals={meals}
        selectedIds={selectedIds}
        onToggle={onToggle}
      />
    </>
  );
}
