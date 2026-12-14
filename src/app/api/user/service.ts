import { apiFetch, IStandardApiResponse } from "@/lib/api";
import { User } from "@/schema/user";

export async function userGetById(token: string, userId: string) {
  const result = await apiFetch<IStandardApiResponse<User>>(`/user/${userId}`, {
    method: "GET",
    token,
  });

  return result;
}
