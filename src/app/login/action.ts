"use server";

import { redirect } from "next/navigation";
import { loginPost } from "../api/auth/login/service";

export type LoginState = { error: boolean; email: string } | null;

export async function login(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const ok = await authenticate(email, password);

  if (!ok) return { error: true, email };

  redirect("/dashboard");
}

async function authenticate(email: string, password: string) {
  const request = new Request("http://localhost/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const response = await loginPost(request);

  return response.ok;
}
