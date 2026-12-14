"use client";

import { useI18n } from "@/i18n/locale-provider";
import { pt } from "@/i18n/dictionaries/pt";

type Weekday = keyof typeof pt.workout.weekdays;

function isWeekday(value: string): value is Weekday {
  return value in pt.workout.weekdays;
}

export function useWeekdayLabel() {
  const { translate } = useI18n();

  return (weekday: string) =>
    isWeekday(weekday) ? translate(`workout.weekdays.${weekday}`) : weekday;
}
