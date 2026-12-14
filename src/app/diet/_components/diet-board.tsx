"use client";

import { useState, useTransition } from "react";
import { Utensils } from "lucide-react";
import BoardToolbar from "@/components/board-toolbar";
import EmptyState from "@/components/empty-state";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/i18n/locale-provider";
import { useSelection } from "@/lib/use-selection";
import { Diet } from "@/schema/diet";
import { deleteDietList } from "../actions";
import ListDiet from "./list-diet";
import NewDietDialog from "./new-diet-dialog";

export default function DietBoard({ diets }: { diets: Diet[] }) {
  const { translate } = useI18n();
  const { selectedIds, onToggle, clear } = useSelection();
  const [error, setError] = useState<string>();
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      const response = await deleteDietList([...selectedIds]);
      clear();
      setError(response.status === "success" ? undefined : response.message);
    });
  }

  if (diets.length === 0) {
    return (
      <Card>
        <EmptyState
          icon={Utensils}
          title={translate("diet.empty")}
          description={translate("diet.emptyHint")}
        >
          <NewDietDialog />
        </EmptyState>
      </Card>
    );
  }

  return (
    <>
      <BoardToolbar
        selectedCount={selectedIds.size}
        deleteLabel={translate("diet.deleteSelected")}
        isDeleting={isPending}
        error={error}
        onDelete={handleDelete}
      >
        <NewDietDialog />
      </BoardToolbar>

      <ListDiet diets={diets} selectedIds={selectedIds} onToggle={onToggle} />
    </>
  );
}
