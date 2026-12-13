"use client";

import { useI18n } from "@/i18n/locale-provider";
import { Diet } from "@/schema/diet";

export default function DietGoalLabel({ diet }: { diet: Diet }) {
  const { translate } = useI18n();
  const goal = translate(`diet.goals.${diet.diet_goal}`);

  return diet.diet_goal === "MAINTENANCE"
    ? goal
    : `${goal} ${diet.percent_goal}%`;
}
