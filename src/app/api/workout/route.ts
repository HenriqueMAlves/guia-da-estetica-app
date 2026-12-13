import { apiFetch, ApiQueryParams, IStandardApiResponse } from "@/lib/api";
import {
  DailyWorkout,
  DailyWorkoutInput,
  DailyWorkoutUpdateInput,
} from "@/schema/workout";

type WorkoutResponse = IStandardApiResponse<DailyWorkout[]>;

export async function workoutGet(token: string, query?: ApiQueryParams) {
  const result = await apiFetch<WorkoutResponse>("/daily-workout", {
    method: "GET",
    token,
    query,
  });

  return result;
}

export async function workoutCreate(token: string, workout: DailyWorkoutInput) {
  const result = await apiFetch<IStandardApiResponse<DailyWorkout>>(
    "/daily-workout",
    {
      method: "POST",
      token,
      body: JSON.stringify(workout),
    },
  );

  return result;
}

export async function workoutUpdate(
  token: string,
  workoutId: string,
  workout: DailyWorkoutUpdateInput,
) {
  const result = await apiFetch<IStandardApiResponse<DailyWorkout>>(
    `/daily-workout/${workoutId}`,
    {
      method: "PATCH",
      token,
      body: JSON.stringify(workout),
    },
  );

  return result;
}

export async function workoutDelete(token: string, workoutId: string) {
  const result = await apiFetch<IStandardApiResponse<DailyWorkout>>(
    `/daily-workout/${workoutId}`,
    {
      method: "DELETE",
      token,
    },
  );

  return result;
}
