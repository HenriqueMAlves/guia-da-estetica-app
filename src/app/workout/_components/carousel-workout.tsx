"use client";

import CarouselNav, { CarouselSlide } from "@/components/carousel-nav";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Carousel, CarouselContent } from "@/components/ui/carousel";
import { Checkbox } from "@/components/ui/checkbox";
import { useI18n } from "@/i18n/locale-provider";
import { DailyWorkout } from "@/schema/workout";
import ListExercise from "../_exercise/list-exercise";
import EditWorkoutDialog from "./edit-workout-dialog";
import { useWeekdayLabel } from "./weekday-label";

type Props = {
  workouts: DailyWorkout[];
  selectedIds: Set<string>;
  onToggle: (id: string, checked: boolean) => void;
};

export default function CarouselWorkout({
  workouts,
  selectedIds,
  onToggle,
}: Props) {
  const { translate } = useI18n();
  const getWeekdayLabel = useWeekdayLabel();

  return (
    <Carousel aria-label={translate("workout.title")}>
      <CarouselNav
        label={translate("workout.title")}
        items={workouts.map(({ id, title, weekday }) => ({
          id,
          title,
          hint: getWeekdayLabel(weekday),
        }))}
      />

      <CarouselContent className="items-start">
        {workouts.map((sheet, index) => (
          <CarouselSlide key={sheet.id} index={index}>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Checkbox
                    className="size-5"
                    id={sheet.id}
                    aria-label={sheet.title}
                    checked={selectedIds.has(sheet.id)}
                    onCheckedChange={(checked) =>
                      onToggle(sheet.id, checked === true)
                    }
                  />
                  <CardTitle className="text-xl wrap-anywhere sm:text-2xl">
                    {sheet.title}
                  </CardTitle>
                </div>
                <CardDescription className="space-y-2 pt-1">
                  <div className="flex flex-wrap gap-2">
                    <Badge>{getWeekdayLabel(sheet.weekday)}</Badge>
                    <Badge variant="muted">
                      {translate("workout.exerciseCount", {
                        value: sheet.exercises.length,
                      })}
                    </Badge>
                  </div>
                  {sheet.observation && <p>{sheet.observation}</p>}
                </CardDescription>
                <CardAction>
                  <EditWorkoutDialog workout={sheet} />
                </CardAction>
              </CardHeader>

              <ListExercise workoutId={sheet.id} exercises={sheet.exercises} />
            </Card>
          </CarouselSlide>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
