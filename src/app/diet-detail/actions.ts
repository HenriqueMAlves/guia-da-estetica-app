"use server";

import { activeByCreation } from "@/lib/active-items";
import { ApiError, IStandardApiResponse, toErrorResponse } from "@/lib/api";
import { requireSession } from "@/lib/session";
import { DietDetail } from "@/schema/diet";
import { dietGet } from "../api/diet/route";

export async function getDietDetail(
  dietId: string,
): Promise<IStandardApiResponse<DietDetail>> {
  const { token, userId } = await requireSession();

  try {
    const { data, ...response } = await dietGet(token, {
      filter: { where: { id: dietId, userId, active: true } },
    });
    const diet = data?.[0];

    return {
      ...response,
      data: diet && {
        ...diet,
        meals: activeByCreation(diet.meals).map((meal) => ({
          ...meal,
          foods: activeByCreation(meal.foods),
        })),
      },
    };
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}
