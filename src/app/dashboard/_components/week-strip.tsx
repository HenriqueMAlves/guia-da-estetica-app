"use client";

import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";
import { DailyWorkout } from "@/schema/workout";
import { getDayWorkouts, getWeekDates, WEEK, Weekday } from "./week";

type Props = {
  workouts: DailyWorkout[];
  today: Date;
  selected: Weekday;
  onSelect: (weekday: Weekday) => void;
};

export default function WeekStrip({
  workouts,
  today,
  selected,
  onSelect,
}: Props) {
  const { translate } = useI18n();
  const dates = getWeekDates(today);

  return (
    <div
      role="group"
      aria-label={translate("dashboard.workout.week")}
      className="grid grid-cols-7 gap-1 sm:gap-2"
    >
      {WEEK.map((weekday, i) => {
        const isSelected = weekday === selected;
        const isToday = dates[i].getTime() === today.getTime();
        const hasWorkout = getDayWorkouts(workouts, weekday).length > 0;
        const name = translate(`workout.weekdays.${weekday}`);

        return (
          <button
            key={weekday}
            type="button"
            aria-pressed={isSelected}
            aria-current={isToday ? "date" : undefined}
            aria-label={`${name}: ${translate(
              hasWorkout
                ? "dashboard.workout.hasWorkout"
                : "dashboard.workout.rest",
            )}`}
            onClick={() => onSelect(weekday)}
            className={cn(
              "flex flex-col items-center gap-1 rounded-lg border py-2 transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
              isSelected && "border-brand bg-brand/15 hover:bg-brand/15",
            )}
          >
            <span className="text-xs text-muted-foreground">
              {name.slice(0, 3)}
            </span>
            <span
              className={cn(
                "flex size-8 items-center justify-center rounded-full text-base font-semibold",
                isToday && "bg-highlight text-highlight-foreground",
              )}
            >
              {dates[i].getDate()}
            </span>
            <span
              className={cn(
                "size-1.5 rounded-full",
                hasWorkout ? "bg-brand" : "bg-transparent",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
