"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import AlertMessage from "@/components/alert-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/i18n/locale-provider";
import { login, type LoginState } from "./action";

const initialState: LoginState = null;

export function LoginForm() {
  const { translate } = useI18n();
  const [state, formAction, isPending] = useActionState(login, initialState);
  const [isVisible, setIsVisible] = useState(false);

  return (
    <form action={formAction} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="email">{translate("auth.login.email")}</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state?.email}
          placeholder={translate("auth.login.emailPlaceholder")}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">{translate("auth.login.password")}</Label>
        <div className="relative">
          <Input
            id="password"
            name="password"
            type={isVisible ? "text" : "password"}
            autoComplete="current-password"
            required
            className="pr-11"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="absolute inset-y-0 right-1 my-auto text-muted-foreground"
            aria-label={translate(
              isVisible ? "auth.login.hidePassword" : "auth.login.showPassword",
            )}
            onClick={() => setIsVisible(!isVisible)}
          >
            {isVisible ? <EyeOff /> : <Eye />}
          </Button>
        </div>
      </div>

      {state?.error && (
        <AlertMessage>{translate("auth.login.invalid")}</AlertMessage>
      )}

      <Button type="submit" size="lg" className="w-full" isLoading={isPending}>
        {translate("auth.login.submit")}
      </Button>
    </form>
  );
}
