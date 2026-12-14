import { NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/session";
import { ApiError, apiFetch, IStandardApiResponse } from "@/lib/api";
import { loginSchema } from "@/schema/auth";

type LoginResponse = IStandardApiResponse<{
  accessToken: string;
}>;

export async function loginPost(request: Request) {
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
    if (!result || !result.data) throw Error("Fail to fetch from server");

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
