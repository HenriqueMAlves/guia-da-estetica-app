import { apiFetch, ApiQueryParams, IStandardApiResponse } from "@/lib/api";
import {
  BodyMetrics,
  BodyMetricsAverage,
  BodyMetricsInput,
} from "@/schema/body-metrics";

export async function bodyMetricsGet(token: string, query?: ApiQueryParams) {
  const result = await apiFetch<IStandardApiResponse<BodyMetrics[]>>(
    "/body-metrics",
    {
      method: "GET",
      token,
      query,
    },
  );

  return result;
}

export async function bodyMetricsUserAverage(token: string, userId: string) {
  const result = await apiFetch<IStandardApiResponse<BodyMetricsAverage>>(
    `/body-metrics/user-average/${userId}`,
    {
      method: "GET",
      token,
    },
  );

  return result;
}

export async function bodyMetricsCreate(
  token: string,
  bodyMetrics: BodyMetricsInput,
) {
  const result = await apiFetch<IStandardApiResponse<BodyMetrics>>(
    "/body-metrics",
    {
      method: "POST",
      token,
      body: JSON.stringify(bodyMetrics),
    },
  );

  return result;
}
