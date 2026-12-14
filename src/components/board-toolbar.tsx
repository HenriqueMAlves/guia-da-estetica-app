"use client";

import { ReactNode, useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";
import AlertMessage from "./alert-message";
import ConfirmDeleteDialog from "./confirm-delete-dialog";

type Props = {
  children: ReactNode;
  selectedCount: number;
  deleteLabel: string;
  isDeleting: boolean;
  error?: string;
  onDelete: () => void;
};

export default function BoardToolbar({
  children,
  selectedCount,
  deleteLabel,
  isDeleting,
  error,
  onDelete,
}: Props) {
  const { translate } = useI18n();
  const [isConfirming, setIsConfirming] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {children}
        <Button
          variant="destructive"
          className={cn("sm:ml-auto", selectedCount === 0 && "max-sm:hidden")}
          disabled={selectedCount === 0}
          isLoading={isDeleting}
          onClick={() => setIsConfirming(true)}
        >
          {!isDeleting && <Trash2 className="size-4" />}
          {deleteLabel}
          {selectedCount > 0 && ` (${selectedCount})`}
        </Button>
      </div>

      {error && <AlertMessage>{error}</AlertMessage>}

      <ConfirmDeleteDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title={translate("common.confirmDelete.many", { value: selectedCount })}
        onConfirm={onDelete}
      />
    </div>
  );
}
