"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/i18n/locale-provider";
import { Diet } from "@/schema/diet";
import { deleteDietList } from "../actions";
import ListDiet from "./list-diet";
import NewDietDialog from "./new-diet-dialog";

export default function DietBoard({ diets }: { diets: Diet[] }) {
  const { translate } = useI18n();
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  function toggleSelected(id: string, checked: boolean) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  function handleDelete() {
    startTransition(async () => {
      const response = await deleteDietList([...selectedIds]);
      setSelectedIds(new Set());
      setError(response.status === "success" ? undefined : response.message);
    });
  }

  return (
    <>
      <Card>
        <div className="flex gap-2 overflow-x-auto pl-2">
          <NewDietDialog />
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={selectedIds.size === 0 || isPending}
          >
            <Trash2 className="size-4" />
            {translate("diet.deleteSelected")}
          </Button>
        </div>
        {error && (
          <p role="alert" className="px-4 text-sm text-destructive">
            {error}
          </p>
        )}
      </Card>

      <Card className="flex-1">
        <ListDiet
          diets={diets}
          selectedIds={selectedIds}
          onToggle={toggleSelected}
        />
      </Card>
    </>
  );
}
