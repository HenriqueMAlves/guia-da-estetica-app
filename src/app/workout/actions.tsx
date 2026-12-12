"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { workoutGet } from "../api/workout/workout/route";

export async function logout() {
  (await cookies()).delete("access_token");
  redirect("/login");
}

export async function getWorkoutByUserId() {
  const token = (await cookies()).get("access_token")?.value;
  if (!token) redirect("/login");

  const { sub: userId } = JSON.parse(
    Buffer.from(token.split(".")[1], "base64url").toString(),
  );

  return workoutGet(token, {
    filter: {
      where: { userId, active: true },
      include: { exercises: { where: { active: true } } },
    },
  });
}
