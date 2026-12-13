"use client";

import { ComponentProps } from "react";
import { useI18n } from "@/i18n/locale-provider";
import { Food } from "@/schema/food";
import FormDialog from "../_components/form-dialog";
import { FOOD_FIELDS } from "./food-fields";

type Props = Omit<
  ComponentProps<typeof FormDialog>,
  "fields" | "errorMessage"
> & { food?: Food };

export default function FoodFormDialog({ food, ...props }: Props) {
  const { translate } = useI18n();

  return (
    <FormDialog
      {...props}
      errorMessage={translate("diet.detail.food.saveError")}
      fields={FOOD_FIELDS.map(({ name, label }) => ({
        name,
        label: translate(label),
        type: name === "name" ? "text" : "number",
        defaultValue: food?.[name],
      }))}
    />
  );
}
