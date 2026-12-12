import { Exercise } from "./exercise";

export type DailyWorkout = {
  id: string;
  title: string;
  weekday: string;
  observation: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  userId: string;
  exercises: Exercise[];
};
