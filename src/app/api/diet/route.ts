import { apiFetch, ApiQueryParams, IStandardApiResponse } from "@/lib/api";
import { Diet, DietDetail, DietInput } from "@/schema/diet";

export async function dietGet(token: string, query?: ApiQueryParams) {
  const result = await apiFetch<IStandardApiResponse<DietDetail[]>>("/diet", {
    method: "GET",
    token,
    query,
  });

  return result;
}

export async function dietCreate(token: string, diet: DietInput) {
  const result = await apiFetch<IStandardApiResponse<Diet>>("/diet", {
    method: "POST",
    token,
    body: JSON.stringify(diet),
  });

  return result;
}

export async function dietDelete(token: string, dietId: string) {
  const result = await apiFetch<IStandardApiResponse<Diet>>(`/diet/${dietId}`, {
    method: "DELETE",
    token,
  });

  return result;
}
