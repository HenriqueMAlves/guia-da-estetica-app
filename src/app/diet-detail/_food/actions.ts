"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { ApiError, IStandardApiResponse, toErrorResponse } from "@/lib/api";
import { requireSession } from "@/lib/session";
import { Food, foodSchema, foodUpdateSchema } from "@/schema/food";
import { foodCreate, foodDelete, foodUpdate } from "../../api/food/service";

export async function createFood(
  mealId: string,
  formData: FormData,
): Promise<IStandardApiResponse<Food>> {
  const { token } = await requireSession();

  const parsed = foodSchema.safeParse({
    name: formData.get("name"),
    quantity: formData.get("quantity"),
    weight: formData.get("weight"),
    protein: formData.get("protein"),
    fat: formData.get("fat"),
    carb: formData.get("carb"),
    kcal: formData.get("kcal"),
    mealId,
  });
  if (!parsed.success) {
    return {
      status: "fail",
      message: parsed.error.issues[0].message,
      errors: z.flattenError(parsed.error).fieldErrors,
      timestamp: new Date().toISOString(),
    };
  }

  try {
    const response = await foodCreate(token, parsed.data);
    refresh();
    return response;
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function updateFood(
  foodId: string,
  formData: FormData,
): Promise<IStandardApiResponse<Food>> {
  const { token } = await requireSession();

  const parsed = foodUpdateSchema.safeParse({
    name: formData.get("name"),
    quantity: formData.get("quantity"),
    weight: formData.get("weight"),
    protein: formData.get("protein"),
    fat: formData.get("fat"),
    carb: formData.get("carb"),
    kcal: formData.get("kcal"),
  });
  if (!parsed.success) {
    return {
      status: "fail",
      message: parsed.error.issues[0].message,
      errors: z.flattenError(parsed.error).fieldErrors,
      timestamp: new Date().toISOString(),
    };
  }

  try {
    const response = await foodUpdate(token, foodId, parsed.data);
    refresh();
    return response;
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function deleteFood(
  foodId: string,
): Promise<IStandardApiResponse<Food>> {
  const { token } = await requireSession();

  try {
    const response = await foodDelete(token, foodId);
    refresh();
    return response;
  } catch (error) {
    refresh();
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}
