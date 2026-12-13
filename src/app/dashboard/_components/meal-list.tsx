"use client";

import { ChevronDown } from "lucide-react";
import { useI18n } from "@/i18n/locale-provider";
import { getNutrition } from "./nutrition";

export default function MealList({
  meals,
}: {
  meals: ReturnType<typeof getNutrition>["meals"];
}) {
  const { translate, locale } = useI18n();
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });

  if (meals.length === 0) {
    return (
      <p className="text-muted-foreground">
        {translate("diet.detail.meal.empty")}
      </p>
    );
  }

  return (
    <div className="max-h-64 overflow-y-auto border-t border-foreground/10">
      {meals.map((meal) => (
        <details
          key={meal.id}
          className="group/meal border-b border-foreground/10 last:border-0"
        >
          <summary className="flex cursor-pointer list-none items-center gap-2 py-2.5 hover:bg-primary/10 [&::-webkit-details-marker]:hidden">
            <ChevronDown className="size-4 shrink-0 transition-transform group-open/meal:rotate-180" />
            <span className="truncate font-medium">{meal.name}</span>
            <span className="ml-auto shrink-0 text-muted-foreground">
              {number.format(meal.kcal)} kcal
            </span>
          </summary>
          <ul className="space-y-1 pb-3 pl-6 text-xs text-muted-foreground">
            {meal.foods.length === 0 && (
              <li>{translate("dashboard.diet.noFoods")}</li>
            )}
            {meal.foods.map((food) => (
              <li key={food.id} className="flex justify-between gap-2">
                <span className="truncate">{food.name}</span>
                <span className="shrink-0">
                  {number.format(food.kcal)} kcal
                </span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
