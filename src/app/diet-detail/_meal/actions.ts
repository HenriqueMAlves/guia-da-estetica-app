"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { ApiError, IStandardApiResponse, toErrorResponse } from "@/lib/api";
import { requireSession } from "@/lib/session";
import { Meal, mealSchema, mealUpdateSchema } from "@/schema/meal";
import { mealCreate, mealDelete, mealUpdate } from "../../api/meal/service";

export async function createMeal(
  dietId: string,
  formData: FormData,
): Promise<IStandardApiResponse<Meal>> {
  const { token } = await requireSession();

  const parsed = mealSchema.safeParse({
    name: formData.get("name"),
    observation: formData.get("observation") || undefined,
    dietId,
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
    const response = await mealCreate(token, parsed.data);
    refresh();
    return response;
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function updateMeal(
  mealId: string,
  formData: FormData,
): Promise<IStandardApiResponse<Meal>> {
  const { token } = await requireSession();

  const parsed = mealUpdateSchema.safeParse({
    name: formData.get("name"),
    observation: formData.get("observation") || undefined,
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
    const response = await mealUpdate(token, mealId, {
      ...parsed.data,
      observation: parsed.data.observation || null,
    });
    refresh();
    return response;
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function deleteMealList(
  idList: string[],
): Promise<IStandardApiResponse<Meal[]>> {
  const { token } = await requireSession();

  try {
    const responses = await Promise.all(
      idList.map((mealId) => mealDelete(token, mealId)),
    );

    refresh();
    return {
      status: "success",
      data: responses.flatMap((response) => response.data ?? []),
      message: "Meals deleted successfully",
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    refresh();
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}
