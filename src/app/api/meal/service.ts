import { apiFetch, IStandardApiResponse } from "@/lib/api";
import { Meal, MealInput, MealUpdateInput } from "@/schema/meal";

export async function mealCreate(token: string, meal: MealInput) {
  const result = await apiFetch<IStandardApiResponse<Meal>>("/meal", {
    method: "POST",
    token,
    body: JSON.stringify(meal),
  });

  return result;
}

export async function mealUpdate(
  token: string,
  mealId: string,
  meal: MealUpdateInput,
) {
  const result = await apiFetch<IStandardApiResponse<Meal>>(`/meal/${mealId}`, {
    method: "PATCH",
    token,
    body: JSON.stringify(meal),
  });

  return result;
}

export async function mealDelete(token: string, mealId: string) {
  const result = await apiFetch<IStandardApiResponse<Meal>>(`/meal/${mealId}`, {
    method: "DELETE",
    token,
  });

  return result;
}
