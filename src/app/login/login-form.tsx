"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login, type LoginState } from "./action";

type Labels = {
  email: string;
  emailPlaceholder: string;
  password: string;
  submit: string;
  invalid: string;
};

type Props = {
  labels: Labels;
};

const initialState: LoginState = null;

export function LoginForm({ labels }: Props) {
  const [state, formAction, isPending] = useActionState(login, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">{labels.email}</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder={labels.emailPlaceholder}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">{labels.password}</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="**********"
        />
      </div>

      {state?.error && (
        <p role="alert" className="text-sm text-destructive">
          {labels.invalid}
        </p>
      )}

      <Button type="submit" className="w-full" disabled={isPending}>
        {labels.submit}
      </Button>
    </form>
  );
}
