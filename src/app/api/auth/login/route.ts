import { NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/session";
import { ApiError, apiFetch } from "@/lib/api";

export type ApiEnvelope<T> = {
  status: string;
  data: T;
  message: string;
  timestamp: string;
};

type LoginResponse = ApiEnvelope<{
  accessToken: string;
}>;

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    const result = await apiFetch<LoginResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    await setSessionCookie(result.data.accessToken);

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }

    return NextResponse.json({ message: "Unexpected error" }, { status: 500 });
  }
}
