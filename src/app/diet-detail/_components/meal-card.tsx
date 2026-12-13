"use client";

import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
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
  return (
    <Card className="h-[calc(100vh-15rem)] bg-(--card-contrast) p-6">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Checkbox
            className="size-5 rounded-full"
            id={meal.id}
            aria-label={meal.name}
            checked={selected}
            onCheckedChange={(checked) => onToggle(meal.id, checked === true)}
          />
          <CardTitle className="text-5xl">{meal.name}</CardTitle>
        </div>
        <CardDescription>{meal.observation}</CardDescription>
        <CardAction>
          <EditMealDialog meal={meal} />
        </CardAction>
      </CardHeader>

      <ListFood mealId={meal.id} foods={meal.foods} />
    </Card>
  );
}
