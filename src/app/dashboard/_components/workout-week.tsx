"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useI18n } from "@/i18n/locale-provider";
import { DailyWorkout } from "@/schema/workout";
import DayWorkout from "./day-workout";
import { useToday } from "./use-today";
import { getWeekday, Weekday } from "./week";
import WeekStrip from "./week-strip";

export default function WorkoutWeek({
  workouts,
}: {
  workouts: DailyWorkout[];
}) {
  const { translate } = useI18n();
  const today = useToday();
  const [picked, setPicked] = useState<Weekday>();

  const todayWeekday = today && getWeekday(today);
  const selected = picked ?? todayWeekday;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{translate("dashboard.workout.title")}</CardTitle>
        <CardDescription className="min-h-5">
          {selected &&
            (selected === todayWeekday
              ? translate("dashboard.workout.today", {
                  day: translate(`workout.weekdays.${selected}`),
                })
              : translate(`workout.weekdays.${selected}`))}
        </CardDescription>
        <CardAction>
          <Button asChild variant="ghost" size="sm">
            <Link href="/workout">{translate("dashboard.viewAll")}</Link>
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="min-h-72 space-y-4">
        {today && selected && (
          <>
            <WeekStrip
              workouts={workouts}
              today={today}
              selected={selected}
              onSelect={setPicked}
            />
            <DayWorkout
              workouts={workouts}
              weekday={selected}
              onSelect={setPicked}
            />
          </>
        )}
      </CardContent>
    </Card>
  );
}
