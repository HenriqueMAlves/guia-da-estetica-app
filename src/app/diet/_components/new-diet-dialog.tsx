"use client";

import { ComponentProps, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useI18n } from "@/i18n/locale-provider";
import { createDiet } from "../actions";
import DietForm from "./diet-form";

export default function NewDietDialog({
  variant,
}: Pick<ComponentProps<typeof Button>, "variant">) {
  const { translate } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={variant}>
          <Plus className="size-4" />
          {translate("diet.new")}
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{translate("diet.new")}</DialogTitle>
          <DialogDescription>
            {translate("diet.form.description")}
          </DialogDescription>
        </DialogHeader>

        <DietForm onSave={createDiet} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
