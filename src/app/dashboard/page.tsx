import { Suspense } from "react";
import { connection } from "next/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError, apiFetch } from "@/lib/api";
import { SESSION_COOKIE } from "@/lib/session";

export default function DashboardPage() {
  return (
    <Suspense fallback={<p>Carregando...</p>}>
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  await connection();

  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) redirect("/login");

  try {
    await apiFetch("/auth/me", { token });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect("/api/auth/logout");
    }
    throw error;
  }

  return <h1>Dashboard</h1>;
}
