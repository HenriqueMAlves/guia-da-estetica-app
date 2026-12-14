"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError, IStandardApiResponse, toErrorResponse } from "@/lib/api";
import { requireSession } from "@/lib/session";
import { User } from "@/schema/user";
import { userGetById } from "../api/user/service";

export async function getUser(): Promise<IStandardApiResponse<User>> {
  const { token, userId } = await requireSession();

  try {
    return await userGetById(token, userId);
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function logout() {
  (await cookies()).delete("access_token");
  redirect("/login");
}
