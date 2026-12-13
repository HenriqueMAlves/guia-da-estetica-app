"use client";

import { Fragment, useState, useTransition } from "react";
import { CardContent } from "@/components/ui/card";
import { useI18n } from "@/i18n/locale-provider";
import { Food } from "@/schema/food";
import { deleteFood } from "../_food/actions";
import { FOOD_FIELDS } from "../_food/food-fields";
import NewFoodDialog from "../_food/new-food-dialog";
import FoodOptions from "./food-options";

export default function ListFood({
  mealId,
  foods,
}: {
  mealId: string;
  foods: Food[];
}) {
  const { translate, locale } = useI18n();
  const [hasDeleteError, setHasDeleteError] = useState(false);
  const [isDeleting, startTransition] = useTransition();

  function handleDelete(foodId: string) {
    startTransition(async () => {
      const response = await deleteFood(foodId);
      setHasDeleteError(response.status !== "success");
    });
  }

  return (
    <>
      <CardContent className="min-h-0 flex-1 overflow-y-auto py-1">
        <div className="grid w-full grid-cols-[minmax(8rem,1fr)_repeat(13,auto)] gap-x-3">
          <div className="col-span-full grid h-10 grid-cols-subgrid items-center border-b-4 border-solid border-primary px-1">
            {FOOD_FIELDS.map((field, index) => (
              <Fragment key={field.name}>
                {index > 0 && <div className="font-bold">|</div>}
                <div className="text-sm font-bold uppercase">
                  {translate(field.label)}
                </div>
              </Fragment>
            ))}
          </div>

          {foods.map((food) => (
            <div
              key={food.id}
              className="group col-span-full grid h-10 grid-cols-subgrid items-center border-b-2 border-solid border-primary px-1 font-bold hover:bg-accent"
            >
              {FOOD_FIELDS.map((field) =>
                field.name === "name" ? (
                  <div
                    key={field.name}
                    className="truncate group-hover:text-popover-foreground"
                    title={food.name}
                  >
                    {food.name}
                  </div>
                ) : (
                  <Fragment key={field.name}>
                    <div className="group-hover:text-popover-foreground">|</div>
                    <div className="text-muted-foreground group-hover:text-popover-foreground">
                      {food[field.name].toLocaleString(locale)}
                    </div>
                  </Fragment>
                ),
              )}
              <FoodOptions
                food={food}
                disabled={isDeleting}
                onDelete={handleDelete}
              />
            </div>
          ))}
        </div>
      </CardContent>

      {hasDeleteError && (
        <p
          role="alert"
          className="px-(--card-spacing) text-sm text-destructive"
        >
          {translate("diet.detail.food.deleteError")}
        </p>
      )}

      <NewFoodDialog mealId={mealId} />
    </>
  );
}
