import { apiFetch, ApiQueryParams, IStandardApiResponse } from "@/lib/api";
import { DailyWorkout } from "@/schema/workout";

type WorkoutResponse = IStandardApiResponse<DailyWorkout[]>;

export async function workoutGet(token?: string, query?: ApiQueryParams) {
  const result = await apiFetch<WorkoutResponse>("/daily-workout", {
    method: "GET",
    token,
    query,
  });

  return result.data ?? [];
}
