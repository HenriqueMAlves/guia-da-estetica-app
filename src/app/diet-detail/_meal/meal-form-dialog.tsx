"use client";

import { ComponentProps } from "react";
import { useI18n } from "@/i18n/locale-provider";
import { Meal } from "@/schema/meal";
import FormDialog from "../_components/form-dialog";

type Props = Omit<
  ComponentProps<typeof FormDialog>,
  "fields" | "errorMessage"
> & { meal?: Meal };

export default function MealFormDialog({ meal, ...props }: Props) {
  const { translate } = useI18n();

  return (
    <FormDialog
      {...props}
      errorMessage={translate("diet.detail.meal.saveError")}
      fields={[
        {
          name: "name",
          label: translate("diet.detail.meal.name"),
          defaultValue: meal?.name,
        },
        {
          name: "observation",
          label: translate("diet.form.observation"),
          optional: true,
          defaultValue: meal?.observation,
        },
      ]}
    />
  );
}
