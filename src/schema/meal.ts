import { z } from "zod";
import { Food } from "./food";

export type Meal = {
  id: string;
  name: string;
  observation: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  dietId: string;
  foods: Food[];
};

export const mealSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  observation: z.string().trim().optional(),
  active: z.boolean().default(true),
  dietId: z.string().trim().min(1, "Diet ID is required"),
});

export type MealInput = z.infer<typeof mealSchema>;

export const mealUpdateSchema = mealSchema.omit({
  active: true,
  dietId: true,
});

export type MealUpdateInput = Pick<Meal, "name" | "observation">;
