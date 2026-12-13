import { apiFetch, IStandardApiResponse } from "@/lib/api";
import { Food, FoodInput, FoodUpdateInput } from "@/schema/food";

export async function foodCreate(token: string, food: FoodInput) {
  const result = await apiFetch<IStandardApiResponse<Food>>("/food", {
    method: "POST",
    token,
    body: JSON.stringify(food),
  });

  return result;
}

export async function foodUpdate(
  token: string,
  foodId: string,
  food: FoodUpdateInput,
) {
  const result = await apiFetch<IStandardApiResponse<Food>>(`/food/${foodId}`, {
    method: "PATCH",
    token,
    body: JSON.stringify(food),
  });

  return result;
}

export async function foodDelete(token: string, foodId: string) {
  const result = await apiFetch<IStandardApiResponse<Food>>(`/food/${foodId}`, {
    method: "DELETE",
    token,
  });

  return result;
}
