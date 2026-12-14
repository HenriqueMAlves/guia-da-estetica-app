"use client";

import { useState } from "react";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useI18n } from "@/i18n/locale-provider";
import ConfirmDeleteDialog from "./confirm-delete-dialog";

type Props = {
  name: string;
  disabled: boolean;
  onEdit: () => void;
  onDelete: () => void;
};

export default function RowOptions({
  name,
  disabled,
  onEdit,
  onDelete,
}: Props) {
  const { translate } = useI18n();
  const [isConfirming, setIsConfirming] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`${translate("common.options")}: ${name}`}
          >
            <MoreHorizontal className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={onEdit}>
            <Pencil />
            {translate("common.edit")}
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            disabled={disabled}
            onClick={() => setIsConfirming(true)}
          >
            <Trash2 />
            {translate("common.delete")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ConfirmDeleteDialog
        open={isConfirming}
        onOpenChange={setIsConfirming}
        title={translate("common.confirmDelete.one", { name })}
        onConfirm={onDelete}
      />
    </>
  );
}
