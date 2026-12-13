import { z } from "zod";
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

export const dailyWorkoutSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  weekday: z.string().trim().min(1, "Weekday is required"),
  observation: z.string().trim().optional(),
  active: z.boolean().default(true),
  userId: z.string().trim().min(1, "User ID is required"),
});

export type DailyWorkoutInput = z.infer<typeof dailyWorkoutSchema>;

export const dailyWorkoutUpdateSchema = dailyWorkoutSchema.omit({
  active: true,
  userId: true,
});

export type DailyWorkoutUpdateInput = Pick<
  DailyWorkout,
  "title" | "weekday" | "observation"
>;
