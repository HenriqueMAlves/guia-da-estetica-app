import type { Metadata } from "next";
import { Suspense } from "react";
import Brand from "@/components/brand";
import { PreferencesControls } from "@/components/preferences-control";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { getTranslations } from "@/i18n/server";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginContent />
    </Suspense>
  );
}

function LoginFallback() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-6">
      <div className="h-96 w-full max-w-sm animate-pulse rounded-xl bg-muted" />
    </main>
  );
}

async function LoginContent() {
  const { translate } = await getTranslations();

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center gap-8 bg-radial-[at_50%_0%] from-brand/20 to-transparent to-60% px-4 py-20">
      <PreferencesControls className="absolute top-4 right-4" />

      <div className="flex flex-col items-center gap-3 text-center">
        <Brand className="text-xl" />
        <p className="text-sm text-muted-foreground">
          {translate("auth.login.tagline")}
        </p>
      </div>

      <Card className="w-full max-w-sm">
        <CardHeader>
          <h1 className="text-xl font-semibold tracking-tight">
            {translate("auth.login.title")}
          </h1>
          <CardDescription>
            {translate("auth.login.description")}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </main>
  );
}
