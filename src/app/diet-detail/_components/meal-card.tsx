"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useI18n } from "@/i18n/locale-provider";
import { Meal } from "@/schema/meal";
import EditMealDialog from "../_meal/edit-meal-dialog";
import ListFood from "./list-food";

export default function MealCard({
  meal,
  selected,
  onToggle,
}: {
  meal: Meal;
  selected: boolean;
  onToggle: (id: string, checked: boolean) => void;
}) {
  const { locale } = useI18n();
  const kcal = meal.foods.reduce((total, food) => total + food.kcal, 0);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Checkbox
            className="size-5"
            id={meal.id}
            aria-label={meal.name}
            checked={selected}
            onCheckedChange={(checked) => onToggle(meal.id, checked === true)}
          />
          <CardTitle className="text-xl wrap-anywhere sm:text-2xl">
            {meal.name}
          </CardTitle>
        </div>
        <CardDescription className="space-y-2 pt-1">
          <Badge>{Math.round(kcal).toLocaleString(locale)} kcal</Badge>
          {meal.observation && <p>{meal.observation}</p>}
        </CardDescription>
        <CardAction>
          <EditMealDialog meal={meal} />
        </CardAction>
      </CardHeader>

      <ListFood mealId={meal.id} foods={meal.foods} />
    </Card>
  );
}
