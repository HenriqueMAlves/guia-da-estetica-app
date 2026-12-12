import {
  ApiError,
  apiFetch,
  ApiQueryParams,
  IStandardApiResponse,
} from "@/lib/api";
import { DailyWorkout, dailyWorkoutSchema } from "@/schema/workout";
import { NextResponse } from "next/server";

type WorkoutResponse = IStandardApiResponse<DailyWorkout[]>;

export async function workoutGet(token: string, query?: ApiQueryParams) {
  const result = await apiFetch<WorkoutResponse>("/daily-workout", {
    method: "GET",
    token,
    query,
  });

  return result.data ?? [];
}

export async function workoutCreate(token: string, workout: DailyWorkout) {
  const parsed = dailyWorkoutSchema.safeParse(await workout);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0].message },
      { status: 400 },
    );
  }

  const result = await apiFetch<WorkoutResponse>("/daily-workout", {
    method: "POST",
    token,
    body: JSON.stringify(workout),
  });

  return result.data ?? [];
}
