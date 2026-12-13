import { env } from "@/lib/env";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export interface IStandardApiResponse<T = unknown> {
  status: "success" | "fail" | "error";
  data?: T | null;
  message?: string;
  code?: string;
  errors?: Record<string, string[]> | string[] | null;
  meta?: Record<string, unknown>;
  timestamp: string;
  path?: string;
}

export type ApiQueryParams = {
  filter: {
    where?: Record<string, any>;
    orderBy?: Record<string, any>;
    select?: Record<string, any>;
    include?: Record<string, any>;
    omit?: Record<string, any>;
    distinct?: Record<string, any>;
    cursor?: Record<string, any>;
    take?: Record<string, any>;
    skip?: Record<string, any>;
  };
};

type ApiRequestOptions = RequestInit & {
  token?: string;
  query?: ApiQueryParams;
};

export async function apiFetch<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { token, headers, query, ...init } = options;
  const url = getQueryParams(
    new URL(`${env.NEXT_PUBLIC_API_URL}${path}`),
    query,
  );

  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  const body = (await parseBody(response)) as
    IStandardApiResponse<T> | undefined;

  if (!response.ok || !body || body.status !== "success") {
    throw new ApiError(
      response.status,
      body?.message ??
        response.statusText ??
        "Request failed with an unknown error",
      body,
    );
  }

  return body as T;
}

export function toErrorResponse<T>(error: ApiError): IStandardApiResponse<T> {
  return (
    (error.details as IStandardApiResponse<T> | undefined) ?? {
      status: "error",
      message: error.message,
      timestamp: new Date().toISOString(),
    }
  );
}

async function parseBody(response: Response): Promise<unknown> {
  if (response.status === 204) return undefined;

  const text = await response.text();
  if (!text) return undefined;

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function extractMessage(body: unknown, fallback: string): string {
  if (body && typeof body === "object" && "message" in body) {
    const { message } = body as { message: unknown };
    if (typeof message === "string") return message;
    if (Array.isArray(message)) return message.join(", ");
  }
  return fallback || "Request failed with an unknown error";
}

function getQueryParams(url: URL, query?: ApiQueryParams): URL {
  if (!query) return url;

  url.searchParams.set("filter", JSON.stringify(query.filter));
  return url;
}
