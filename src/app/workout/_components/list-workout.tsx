"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { DailyWorkout } from "@/schema/workout";
import EditWorkoutDialog from "./edit-workout-dialog";
import WeekdayLabel from "./weekday-label";

export default function ListWorkout({
  workouts,
  selectedIds,
  onToggle,
}: {
  workouts: DailyWorkout[];
  selectedIds: Set<string>;
  onToggle: (id: string, checked: boolean) => void;
}) {
  return (
    <div className="flex h-[calc(100vh-15rem)] flex-col overflow-y-auto px-4">
      {workouts.map((sheet) => (
        <div
          key={sheet.id}
          className="flex items-center gap-3 border-b-2 border-solid border-primary px-1 py-3 hover:bg-secondary-foreground"
        >
          <Checkbox
            className="rounded-full size-5"
            id={sheet.id}
            checked={selectedIds.has(sheet.id)}
            onCheckedChange={(checked) => onToggle(sheet.id, checked === true)}
          />
          <div className="text-xl font-bold">{sheet.title}</div>
          <div>|</div>
          <div className="font-bold text-muted-foreground">
            <WeekdayLabel weekday={sheet.weekday} />
          </div>
          <div>|</div>
          <div className="text-muted-foreground">{sheet.observation}</div>
          <div className="ml-auto">
            <EditWorkoutDialog workout={sheet} />
          </div>
        </div>
      ))}
    </div>
  );
}
