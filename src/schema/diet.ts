import { z } from "zod";
import { Meal } from "./meal";

export const DIET_GOALS = ["SURPLUS", "DEFICIT", "MAINTENANCE"] as const;

export type DietGoal = (typeof DIET_GOALS)[number];

export type Diet = {
  id: string;
  title: string;
  diet_goal: DietGoal;
  percent_goal: number;
  observation: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  userId: string;
};

export type DietDetail = Diet & { meals: Meal[] };

export const dietSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  diet_goal: z.enum(DIET_GOALS, "Goal is required"),
  percent_goal: z.coerce.number().int().min(0).max(100),
  observation: z.string().trim().optional(),
  active: z.boolean().default(true),
  userId: z.string().trim().min(1, "User ID is required"),
});

export type DietInput = z.infer<typeof dietSchema>;
