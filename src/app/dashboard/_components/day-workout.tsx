"use client";

import { Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/locale-provider";
import { activeByCreation } from "@/lib/active-items";
import { DailyWorkout } from "@/schema/workout";
import { getDayWorkouts, getNextTrainingDay, Weekday } from "./week";

type Props = {
  workouts: DailyWorkout[];
  weekday: Weekday;
  onSelect: (weekday: Weekday) => void;
};

export default function DayWorkout({ workouts, weekday, onSelect }: Props) {
  const { translate } = useI18n();
  const dayWorkouts = getDayWorkouts(workouts, weekday);

  if (dayWorkouts.length === 0) {
    const next = getNextTrainingDay(workouts, weekday);

    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <Coffee className="size-8 text-primary" />
        <p className="text-lg font-semibold">
          {translate("dashboard.workout.rest")}
        </p>
        {next && (
          <Button variant="outline" onClick={() => onSelect(next)}>
            {translate("dashboard.workout.next", {
              day: translate(`workout.weekdays.${next}`),
              title: getDayWorkouts(workouts, next)[0].title,
            })}
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="max-h-96 space-y-6 overflow-y-auto">
      {dayWorkouts.map((workout) => (
        <WorkoutExercises key={workout.id} workout={workout} />
      ))}
    </div>
  );
}

function WorkoutExercises({ workout }: { workout: DailyWorkout }) {
  const { translate } = useI18n();
  const exercises = activeByCreation(workout.exercises);

  return (
    <section>
      <div className="mb-2">
        <h3 className="text-xl font-semibold">{workout.title}</h3>
        {workout.observation && (
          <p className="text-muted-foreground">{workout.observation}</p>
        )}
      </div>

      {exercises.length === 0 && (
        <p className="py-4 text-muted-foreground">
          {translate("dashboard.workout.noExercises")}
        </p>
      )}
      <ol>
        {exercises.map((exercise, i) => (
          <li
            key={exercise.id}
            className="flex items-center gap-3 border-b border-foreground/10 py-2.5 last:border-0"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold">
              {i + 1}
            </span>
            <div className="min-w-0">
              <p className="truncate font-medium">{exercise.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {exercise.type}
              </p>
            </div>
            <div className="ml-auto shrink-0 text-right">
              <p className="font-semibold">
                {exercise.sets} × {exercise.reps}
              </p>
              {exercise.rest_time !== null && (
                <p className="text-xs text-muted-foreground">
                  {translate("workout.columns.restTime")}: {exercise.rest_time}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
