"use client";

import { useI18n } from "@/i18n/locale-provider";
import { pt } from "@/i18n/dictionaries/pt";

type Weekday = keyof typeof pt.workout.weekdays;

function isWeekday(value: string): value is Weekday {
  return value in pt.workout.weekdays;
}

export default function WeekdayLabel({ weekday }: { weekday: string }) {
  const { translate } = useI18n();

  return isWeekday(weekday)
    ? translate(`workout.weekdays.${weekday}`)
    : weekday;
}
