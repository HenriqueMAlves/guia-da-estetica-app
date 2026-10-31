import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getTranslations } from "@/i18n/server";
import { Suspense } from "react";
import { PreferencesControls } from "@/components/preferences-control";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginContent />
    </Suspense>
  );
}

function LoginFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="h-80 w-full max-w-sm animate-pulse rounded-xl border bg-card" />
    </main>
  );
}

async function LoginContent() {
  const { translate } = await getTranslations();

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-background p-6">
      <PreferencesControls className="absolute right-6 top-6" />

      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>{translate("auth.login.title")}</CardTitle>
          <CardDescription>
            {translate("auth.login.description")}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <LoginForm
            labels={{
              email: translate("auth.login.email"),
              emailPlaceholder: translate("auth.login.emailPlaceholder"),
              password: translate("auth.login.password"),
              submit: translate("auth.login.submit"),
              invalid: translate("auth.login.invalid"),
            }}
          />
        </CardContent>
      </Card>
    </main>
  );
}
