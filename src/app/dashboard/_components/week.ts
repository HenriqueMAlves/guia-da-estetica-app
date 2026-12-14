import { DailyWorkout } from "@/schema/workout";

export const WEEK = ["seg", "ter", "qua", "qui", "sex", "sab", "dom"] as const;

export type Weekday = (typeof WEEK)[number];

// getDay() começa no domingo; a semana aqui começa na segunda
const getWeekIndex = (date: Date) => (date.getDay() + 6) % 7;

export const getWeekday = (date: Date) => WEEK[getWeekIndex(date)];

export function getWeekDates(today: Date): Date[] {
  return WEEK.map(
    (_, i) =>
      new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() - getWeekIndex(today) + i,
      ),
  );
}

export function getDayWorkouts(workouts: DailyWorkout[], weekday: Weekday) {
  return workouts.filter((item) => item.weekday.toLowerCase() === weekday);
}

export function getNextTrainingDay(workouts: DailyWorkout[], from: Weekday) {
  const start = WEEK.indexOf(from);

  return [...WEEK.slice(start + 1), ...WEEK.slice(0, start)].find(
    (weekday) => getDayWorkouts(workouts, weekday).length > 0,
  );
}

export function sortByWeekday(workouts: DailyWorkout[]) {
  const position = ({ weekday }: DailyWorkout) => {
    const index = (WEEK as readonly string[]).indexOf(weekday.toLowerCase());
    return index === -1 ? WEEK.length : index;
  };

  return [...workouts].sort((a, b) => position(a) - position(b));
}
