import { apiFetch, ApiQueryParams, IStandardApiResponse } from "@/lib/api";
import {
  Exercise,
  ExerciseInput,
  ExerciseUpdateInput,
} from "@/schema/exercise";

type ExerciseResponse = IStandardApiResponse<Exercise[]>;

export async function exerciseGet(token: string, query?: ApiQueryParams) {
  const result = await apiFetch<ExerciseResponse>("/exercise", {
    method: "GET",
    token,
    query,
  });

  return result;
}

export async function exerciseCreate(token: string, exercise: ExerciseInput) {
  const result = await apiFetch<IStandardApiResponse<Exercise>>("/exercise", {
    method: "POST",
    token,
    body: JSON.stringify(exercise),
  });

  return result;
}

export async function exerciseUpdate(
  token: string,
  exerciseId: string,
  exercise: ExerciseUpdateInput,
) {
  const result = await apiFetch<IStandardApiResponse<Exercise>>(
    `/exercise/${exerciseId}`,
    {
      method: "PATCH",
      token,
      body: JSON.stringify(exercise),
    },
  );

  return result;
}

export async function exerciseDelete(token: string, exerciseId: string) {
  const result = await apiFetch<IStandardApiResponse<Exercise>>(
    `/exercise/${exerciseId}`,
    {
      method: "DELETE",
      token,
    },
  );

  return result;
}
