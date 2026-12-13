"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import { z } from "zod";
import { ApiError, IStandardApiResponse } from "@/lib/api";
import { DailyWorkout, dailyWorkoutSchema } from "@/schema/workout";
import { workoutCreate, workoutDelete, workoutGet } from "../api/workout/route";

export type CreateWorkoutState = IStandardApiResponse<DailyWorkout> | null;

export async function logout() {
  (await cookies()).delete("access_token");
  redirect("/login");
}

async function getSession() {
  const token = (await cookies()).get("access_token")?.value;
  if (!token) redirect("/login");

  const { sub: userId } = JSON.parse(
    Buffer.from(token.split(".")[1], "base64url").toString(),
  ) as { sub: string };

  return { token, userId };
}

export async function getWorkoutByUserId(): Promise<
  IStandardApiResponse<DailyWorkout[]>
> {
  const { token, userId } = await getSession();

  try {
    return await workoutGet(token, {
      filter: {
        where: { userId, active: true },
        include: { exercises: { where: { active: true } } },
      },
    });
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function createWorkout(
  _prev: CreateWorkoutState,
  formData: FormData,
): Promise<CreateWorkoutState> {
  const { token, userId } = await getSession();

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

export async function deleteWorkoutList(
  idList: string[],
): Promise<IStandardApiResponse<DailyWorkout[]>> {
  const { token } = await getSession();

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

function toErrorResponse<T>(error: ApiError): IStandardApiResponse<T> {
  return (
    (error.details as IStandardApiResponse<T> | undefined) ?? {
      status: "error",
      message: error.message,
      timestamp: new Date().toISOString(),
    }
  );
}
