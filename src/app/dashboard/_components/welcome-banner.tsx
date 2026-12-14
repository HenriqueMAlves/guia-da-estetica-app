"use client";

import Link from "next/link";
import { Ruler } from "lucide-react";
import NewDietDialog from "@/app/diet/_components/new-diet-dialog";
import NewWorkoutDialog from "@/app/workout/_components/new-workout-dialog";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/locale-provider";
import { useToday } from "./use-today";

export default function WelcomeBanner({ name }: { name?: string }) {
  const { translate, locale } = useI18n();
  const today = useToday();

  return (
    <section className="flex flex-wrap items-center justify-between gap-4">
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold sm:text-3xl tracking-tight">
          {name
            ? translate("dashboard.welcome", { name })
            : translate("dashboard.welcomeAnonymous")}
        </h2>
        <p className="min-h-5 text-sm text-muted-foreground first-letter:uppercase">
          {today &&
            new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(
              today,
            )}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <NewWorkoutDialog />
        <NewDietDialog variant="outline" />
        <Button asChild variant="outline">
          <Link href="/body-metrics">
            <Ruler className="size-4" />
            {translate("bodyMetrics.form.title")}
          </Link>
        </Button>
      </div>
    </section>
  );
}
