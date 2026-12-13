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
              "flex cursor-pointer flex-col items-center gap-1 rounded-lg py-2 ring-1 ring-foreground/10 transition-colors outline-none ring-inset hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring",
              isToday && "ring-2 ring-primary",
              isSelected && "bg-primary/20 hover:bg-primary/20",
            )}
          >
            <span className="text-xs text-muted-foreground">
              {name.slice(0, 3)}
            </span>
            <span className="text-lg font-semibold">{dates[i].getDate()}</span>
            <span
              className={cn(
                "size-2 rounded-full",
                hasWorkout ? "bg-primary" : "bg-foreground/10",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
