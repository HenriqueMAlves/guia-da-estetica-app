"use client";

import { MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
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

  if (diets.length === 0) {
    return (
      <p className="px-4 text-muted-foreground">{translate("diet.empty")}</p>
    );
  }

  return (
    <div className="flex h-[calc(100vh-15rem)] flex-col overflow-y-auto px-4">
      {diets.map((diet) => (
        <div
          key={diet.id}
          onDoubleClick={(event) => handleDoubleClick(event, diet.id)}
          className="flex cursor-pointer select-none items-center gap-3 border-b-2 border-solid border-primary px-1 py-3 hover:bg-secondary-foreground"
        >
          <Checkbox
            className="rounded-full size-5"
            id={diet.id}
            aria-label={diet.title}
            checked={selectedIds.has(diet.id)}
            onCheckedChange={(checked) => onToggle(diet.id, checked === true)}
          />
          <div className="text-xl font-bold">{diet.title}</div>
          <div>|</div>
          <div className="font-bold text-muted-foreground">
            <DietGoalLabel diet={diet} />
          </div>
          <div>|</div>
          <div className="text-muted-foreground">{diet.observation}</div>
          <Button asChild variant="ghost" size="icon" className="ml-auto">
            <Link
              href={dietDetailPath(diet.id)}
              aria-label={`${translate("diet.open")}: ${diet.title}`}
            >
              <ChevronRight className="size-5" />
            </Link>
          </Button>
        </div>
      ))}
    </div>
  );
}
