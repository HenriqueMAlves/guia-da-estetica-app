import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "access_token";
const SESSION_MAX_AGE = 60 * 60 * 24 * 3;

export async function setSessionCookie(token: string) {
  const store = await cookies();

  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export async function requireSession() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) redirect("/login");

  const { sub: userId } = JSON.parse(
    Buffer.from(token.split(".")[1], "base64url").toString(),
  ) as { sub: string };

  return { token, userId };
}
