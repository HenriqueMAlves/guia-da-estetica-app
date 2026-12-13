"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import { z } from "zod";
import { ApiError, IStandardApiResponse, toErrorResponse } from "@/lib/api";
import { requireSession } from "@/lib/session";
import {
  DailyWorkout,
  dailyWorkoutSchema,
  dailyWorkoutUpdateSchema,
} from "@/schema/workout";
import {
  workoutCreate,
  workoutDelete,
  workoutGet,
  workoutUpdate,
} from "../api/workout/route";

export async function logout() {
  (await cookies()).delete("access_token");
  redirect("/login");
}

export async function getWorkoutByUserId(): Promise<
  IStandardApiResponse<DailyWorkout[]>
> {
  const { token, userId } = await requireSession();

  try {
    return await workoutGet(token, {
      filter: {
        where: { userId, active: true },
        include: {
          exercises: { where: { active: true }, orderBy: { createdAt: "asc" } },
        },
      },
    });
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function createWorkout(
  formData: FormData,
): Promise<IStandardApiResponse<DailyWorkout>> {
  const { token, userId } = await requireSession();

  const parsed = dailyWorkoutSchema.safeParse({
    title: formData.get("title"),
    weekday: formData.get("weekday"),
    observation: formData.get("observation") || undefined,
    userId,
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
    const response = await workoutCreate(token, parsed.data);
    refresh();
    return response;
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function updateWorkout(
  workoutId: string,
  formData: FormData,
): Promise<IStandardApiResponse<DailyWorkout>> {
  const { token } = await requireSession();

  const parsed = dailyWorkoutUpdateSchema.safeParse({
    title: formData.get("title"),
    weekday: formData.get("weekday"),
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
    const response = await workoutUpdate(token, workoutId, {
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

export async function deleteWorkoutList(
  idList: string[],
): Promise<IStandardApiResponse<DailyWorkout[]>> {
  const { token } = await requireSession();

  try {
    const responses = await Promise.all(
      idList.map((workoutId) => workoutDelete(token, workoutId)),
    );

    refresh();
    return {
      status: "success",
      data: responses.flatMap((response) => response.data ?? []),
      message: "Workouts deleted successfully",
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    refresh();
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}
