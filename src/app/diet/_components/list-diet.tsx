"use client";

import { MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useI18n } from "@/i18n/locale-provider";
import { Diet } from "@/schema/diet";
import DietGoalLabel from "./diet-goal-label";

const dietDetailPath = (dietId: string) => `/diet-detail?dietId=${dietId}`;

export default function ListDiet({
  diets,
  selectedIds,
  onToggle,
}: {
  diets: Diet[];
  selectedIds: Set<string>;
  onToggle: (id: string, checked: boolean) => void;
}) {
  const { translate } = useI18n();
  const router = useRouter();

  function handleDoubleClick(event: MouseEvent<HTMLElement>, dietId: string) {
    // Dois cliques no checkbox ou no ícone não devem contar como abrir o item
    if ((event.target as HTMLElement).closest("button, a")) return;
    router.push(dietDetailPath(dietId));
  }

  return (
    <Card className="py-0">
      <ul className="divide-y">
        {diets.map((diet) => (
          <li
            key={diet.id}
            onDoubleClick={(event) => handleDoubleClick(event, diet.id)}
            className="flex cursor-pointer items-center gap-4 px-(--card-spacing) py-4 transition-colors select-none hover:bg-muted/50"
          >
            <Checkbox
              className="size-5"
              id={diet.id}
              aria-label={diet.title}
              checked={selectedIds.has(diet.id)}
              onCheckedChange={(checked) => onToggle(diet.id, checked === true)}
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold wrap-anywhere">
                  {diet.title}
                </h2>
                <Badge>
                  <DietGoalLabel diet={diet} />
                </Badge>
              </div>
              {diet.observation && (
                <p className="text-muted-foreground">{diet.observation}</p>
              )}
            </div>
            <Button asChild variant="ghost" size="icon">
              <Link
                href={dietDetailPath(diet.id)}
                aria-label={`${translate("diet.open")}: ${diet.title}`}
              >
                <ChevronRight className="size-5" />
              </Link>
            </Button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
