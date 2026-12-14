"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { ApiError, IStandardApiResponse, toErrorResponse } from "@/lib/api";
import { requireSession } from "@/lib/session";
import {
  BodyMetrics,
  BodyMetricsAverage,
  bodyMetricsSchema,
} from "@/schema/body-metrics";
import {
  bodyMetricsCreate,
  bodyMetricsGet,
  bodyMetricsUserAverage,
} from "../api/body-metrics/service";

export async function getBodyMetricsByUserId(): Promise<
  IStandardApiResponse<BodyMetrics[]>
> {
  const { token } = await requireSession();

  try {
    return await bodyMetricsGet(token, {
      filter: { orderBy: { createdAt: "asc" } },
    });
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function getBodyMetricsAverage(): Promise<
  IStandardApiResponse<BodyMetricsAverage>
> {
  const { token } = await requireSession();

  try {
    return await bodyMetricsUserAverage(token);
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}

export async function createBodyMetrics(
  formData: FormData,
): Promise<IStandardApiResponse<BodyMetrics>> {
  const { token } = await requireSession();

  const parsed = bodyMetricsSchema.safeParse({
    age: formData.get("age"),
    height: formData.get("height"),
    weight: formData.get("weight"),
    gender: formData.get("gender"),
    waist: formData.get("waist"),
    neck: formData.get("neck"),
    hip: formData.get("hip") || null,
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
    const response = await bodyMetricsCreate(token, parsed.data);
    refresh();
    return response;
  } catch (error) {
    if (error instanceof ApiError) return toErrorResponse(error);
    throw error;
  }
}
