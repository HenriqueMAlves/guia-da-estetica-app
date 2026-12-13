import { z } from "zod";

export type Food = {
  id: string;
  name: string;
  quantity: number;
  weight: number;
  protein: number;
  fat: number;
  carb: number;
  kcal: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  mealId: string;
};

export const foodSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  quantity: z.coerce.number().min(0),
  weight: z.coerce.number().min(0),
  protein: z.coerce.number().min(0),
  fat: z.coerce.number().min(0),
  carb: z.coerce.number().min(0),
  kcal: z.coerce.number().min(0),
  active: z.boolean().default(true),
  mealId: z.string().trim().min(1, "Meal ID is required"),
});

export type FoodInput = z.infer<typeof foodSchema>;

export const foodUpdateSchema = foodSchema.omit({
  active: true,
  mealId: true,
});

export type FoodUpdateInput = z.infer<typeof foodUpdateSchema>;
