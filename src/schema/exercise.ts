import { z } from "zod";

export type Exercise = {
  id: string;
  name: string;
  type: string;
  sets: string;
  reps: string;
  rest_time: number | null;
  observation: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  workoutId: string;
};

export const exerciseSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  type: z.string().trim().min(1, "Type is required"),
  sets: z.string().trim().min(1, "Sets is required"),
  reps: z.string().trim().min(1, "Reps is required"),
  rest_time: z.coerce.number().int().min(0).optional(),
  observation: z.string().trim().optional(),
  active: z.boolean().default(true),
  workoutId: z.string().trim().min(1, "Workout ID is required"),
});

export type ExerciseInput = z.infer<typeof exerciseSchema>;

export const exerciseUpdateSchema = exerciseSchema.omit({
  active: true,
  workoutId: true,
});

export type ExerciseUpdateInput = Pick<
  Exercise,
  "name" | "type" | "sets" | "reps" | "rest_time" | "observation"
>;
