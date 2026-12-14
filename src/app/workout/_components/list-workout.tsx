"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useI18n } from "@/i18n/locale-provider";
import { DailyWorkout } from "@/schema/workout";
import EditWorkoutDialog from "./edit-workout-dialog";
import { useWeekdayLabel } from "./weekday-label";

export default function ListWorkout({
  workouts,
  selectedIds,
  onToggle,
}: {
  workouts: DailyWorkout[];
  selectedIds: Set<string>;
  onToggle: (id: string, checked: boolean) => void;
}) {
  const { translate } = useI18n();
  const getWeekdayLabel = useWeekdayLabel();

  return (
    <Card className="py-0">
      <ul className="divide-y">
        {workouts.map((sheet) => (
          <li
            key={sheet.id}
            className="flex items-center gap-4 px-(--card-spacing) py-4 transition-colors hover:bg-muted/50"
          >
            <Checkbox
              className="size-5"
              id={sheet.id}
              aria-label={sheet.title}
              checked={selectedIds.has(sheet.id)}
              onCheckedChange={(checked) =>
                onToggle(sheet.id, checked === true)
              }
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold wrap-anywhere">
                  {sheet.title}
                </h2>
                <Badge>{getWeekdayLabel(sheet.weekday)}</Badge>
              </div>
              <p className="text-muted-foreground">
                {translate("workout.exerciseCount", {
                  value: sheet.exercises.length,
                })}
                {sheet.observation && ` · ${sheet.observation}`}
              </p>
            </div>
            <EditWorkoutDialog workout={sheet} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
