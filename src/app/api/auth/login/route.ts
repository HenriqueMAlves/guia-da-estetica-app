import { NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/session";
import { ApiError, apiFetch } from "@/lib/api";
import { loginSchema } from "@/schema/auth";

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
    const parsed = loginSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.issues[0].message },
        { status: 400 },
      );
    }
    const { email, password } = parsed.data;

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
