"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { ApiError, IStandardApiResponse, toErrorResponse } from "@/lib/api";
import { requireSession } from "@/lib/session";
import {
  Exercise,
  exerciseSchema,
  exerciseUpdateSchema,
} from "@/schema/exercise";
import {
  exerciseCreate,
  exerciseDelete,
  exerciseUpdate,
} from "../../api/exercise/service";

export async function createExercise(
  formData: FormData,
): Promise<IStandardApiResponse<Exercise>> {
  const { token } = await requireSession();

  const parsed = exerciseSchema.safeParse({
    name: formData.get("name"),
    type: formData.get("type"),
    sets: formData.get("sets"),
    reps: formData.get("reps"),
    rest_time: formData.get("rest_time") || undefined,
    observation: formData.get("observation") || undefined,
    workoutId: formData.get("workoutId"),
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
    const response = await exerciseCreate(token, parsed.data);
    refresh();
    return response;
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function updateExercise(
  exerciseId: string,
  formData: FormData,
): Promise<IStandardApiResponse<Exercise>> {
  const { token } = await requireSession();

  const parsed = exerciseUpdateSchema.safeParse({
    name: formData.get("name"),
    type: formData.get("type"),
    sets: formData.get("sets"),
    reps: formData.get("reps"),
    rest_time: formData.get("rest_time") || undefined,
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
    const response = await exerciseUpdate(token, exerciseId, {
      ...parsed.data,
      rest_time: parsed.data.rest_time ?? null,
      observation: parsed.data.observation || null,
    });
    refresh();
    return response;
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function deleteExercise(
  exerciseId: string,
): Promise<IStandardApiResponse<Exercise>> {
  const { token } = await requireSession();

  try {
    const response = await exerciseDelete(token, exerciseId);
    refresh();
    return response;
  } catch (error) {
    refresh();
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}
