"use client";

import { useState } from "react";
import Link from "next/link";
import { Utensils } from "lucide-react";
import DietGoalLabel from "@/app/diet/_components/diet-goal-label";
import EmptyState from "@/components/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/i18n/locale-provider";
import { DietDetail } from "@/schema/diet";
import MacroBreakdown from "./macro-breakdown";
import MealList from "./meal-list";
import { getNutrition } from "./nutrition";

export default function DietSummary({ diets }: { diets: DietDetail[] }) {
  const { translate, locale } = useI18n();
  const [dietId, setDietId] = useState<string>();
  const diet = diets.find((item) => item.id === dietId) ?? diets[0];
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  const nutrition = diet && getNutrition(diet);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{translate("dashboard.diet.title")}</CardTitle>
        <CardAction>
          <Button asChild variant="ghost" size="sm">
            <Link href={diet ? `/diet-detail?dietId=${diet.id}` : "/diet"}>
              {translate(diet ? "diet.open" : "dashboard.viewAll")}
            </Link>
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-5">
        {!nutrition && (
          <EmptyState
            icon={Utensils}
            title={translate("diet.empty")}
            description={translate("diet.emptyHint")}
          />
        )}

        {nutrition && (
          <>
            {diets.length > 1 ? (
              <Select value={diet.id} onValueChange={setDietId}>
                <SelectTrigger
                  className="w-full"
                  aria-label={translate("dashboard.diet.select")}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {diets.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <p className="text-lg font-semibold">{diet.title}</p>
            )}

            <div className="flex flex-wrap items-end justify-between gap-2">
              <p className="text-3xl font-semibold">
                {number.format(nutrition.kcal)}
                <span className="ml-1 text-sm font-normal text-muted-foreground">
                  {translate("dashboard.diet.kcalPerDay")}
                </span>
              </p>
              <Badge>
                <DietGoalLabel diet={diet} />
              </Badge>
            </div>

            <MacroBreakdown macros={nutrition.macros} />
            <MealList key={diet.id} meals={nutrition.meals} />
          </>
        )}
      </CardContent>
    </Card>
  );
}
