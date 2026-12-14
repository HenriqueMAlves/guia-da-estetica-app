"use client";

import { useState, useTransition } from "react";
import AlertMessage from "@/components/alert-message";
import RowOptions from "@/components/row-options";
import { CardContent } from "@/components/ui/card";
import { Table, TableCell, TableHead, TableRow } from "@/components/ui/table";
import { useI18n } from "@/i18n/locale-provider";
import { Food } from "@/schema/food";
import { deleteFood } from "../_food/actions";
import EditFoodDialog from "../_food/edit-food-dialog";
import { FOOD_FIELDS } from "../_food/food-fields";
import NewFoodDialog from "../_food/new-food-dialog";

const [NAME, ...VALUES] = FOOD_FIELDS;

// No celular só as calorias têm coluna; o resto vai abaixo do nome
const isDetail = (name: string) => name !== "kcal";

export default function ListFood({
  mealId,
  foods,
}: {
  mealId: string;
  foods: Food[];
}) {
  const { translate, locale } = useI18n();
  const [editing, setEditing] = useState<Food>();
  const [isEditing, setIsEditing] = useState(false);
  const [hasDeleteError, setHasDeleteError] = useState(false);
  const [isDeleting, startTransition] = useTransition();

  function handleDelete(foodId: string) {
    startTransition(async () => {
      const response = await deleteFood(foodId);
      setHasDeleteError(response.status !== "success");
    });
  }

  return (
    <CardContent className="space-y-4">
      {foods.length === 0 ? (
        <p className="py-6 text-center text-muted-foreground">
          {translate("dashboard.diet.noFoods")}
        </p>
      ) : (
        <Table>
          <thead>
            <TableRow>
              <TableHead className="pl-0">{translate(NAME.label)}</TableHead>
              {VALUES.map(({ name, label }) => (
                <TableHead
                  key={name}
                  className={
                    isDetail(name) ? "text-right max-md:hidden" : "text-right"
                  }
                >
                  {translate(label)}
                </TableHead>
              ))}
              <TableHead className="w-9 px-0">
                <span className="sr-only">{translate("common.options")}</span>
              </TableHead>
            </TableRow>
          </thead>
          <tbody>
            {foods.map((food) => (
              <TableRow key={food.id}>
                <TableCell className="pl-0">
                  <p className="font-medium wrap-anywhere">{food.name}</p>
                  <p className="text-xs text-muted-foreground md:hidden">
                    {VALUES.filter(({ name }) => isDetail(name))
                      .map(
                        ({ name, label }) =>
                          `${translate(label)}: ${food[name].toLocaleString(locale)}`,
                      )
                      .join(" · ")}
                  </p>
                </TableCell>
                {VALUES.map(({ name }) => (
                  <TableCell
                    key={name}
                    className={
                      isDetail(name)
                        ? "text-right text-muted-foreground tabular-nums max-md:hidden"
                        : "text-right font-medium tabular-nums"
                    }
                  >
                    {food[name].toLocaleString(locale)}
                  </TableCell>
                ))}
                <TableCell className="px-0">
                  <RowOptions
                    name={food.name}
                    disabled={isDeleting}
                    onEdit={() => {
                      setEditing(food);
                      setIsEditing(true);
                    }}
                    onDelete={() => handleDelete(food.id)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      )}

      {hasDeleteError && (
        <AlertMessage>{translate("diet.detail.food.deleteError")}</AlertMessage>
      )}

      <NewFoodDialog mealId={mealId} />

      {editing && (
        <EditFoodDialog
          food={editing}
          open={isEditing}
          onOpenChange={setIsEditing}
        />
      )}
    </CardContent>
  );
}
