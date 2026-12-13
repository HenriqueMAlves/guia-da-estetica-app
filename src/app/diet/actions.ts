"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { ApiError, IStandardApiResponse, toErrorResponse } from "@/lib/api";
import { requireSession } from "@/lib/session";
import { Diet, DietDetail, dietSchema } from "@/schema/diet";
import { dietCreate, dietDelete, dietGet } from "../api/diet/route";

export async function getDietByUserId(): Promise<
  IStandardApiResponse<DietDetail[]>
> {
  const { token, userId } = await requireSession();

  try {
    return await dietGet(token, {
      filter: {
        where: { userId, active: true },
        orderBy: { createdAt: "asc" },
      },
    });
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function createDiet(
  formData: FormData,
): Promise<IStandardApiResponse<Diet>> {
  const { token, userId } = await requireSession();

  const goal = formData.get("diet_goal");
  const parsed = dietSchema.safeParse({
    title: formData.get("title"),
    diet_goal: goal,
    percent_goal: goal === "MAINTENANCE" ? 0 : formData.get("percent_goal"),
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
    const response = await dietCreate(token, parsed.data);
    refresh();
    return response;
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function deleteDietList(
  idList: string[],
): Promise<IStandardApiResponse<Diet[]>> {
  const { token } = await requireSession();

  try {
    const responses = await Promise.all(
      idList.map((dietId) => dietDelete(token, dietId)),
    );

    refresh();
    return {
      status: "success",
      data: responses.flatMap((response) => response.data ?? []),
      message: "Diets deleted successfully",
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    refresh();
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}
