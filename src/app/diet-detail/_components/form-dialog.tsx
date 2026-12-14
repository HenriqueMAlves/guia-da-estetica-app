"use client";

import { FormEvent, ReactNode, useId, useState, useTransition } from "react";
import AlertMessage from "@/components/alert-message";
import FieldLabel from "@/components/field-label";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/i18n/locale-provider";
import { IStandardApiResponse } from "@/lib/api";

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "number";
  optional?: boolean;
  defaultValue?: string | number | null;
};

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  errorMessage: string;
  fields: FormField[];
  trigger?: ReactNode;
  onSave: (formData: FormData) => Promise<IStandardApiResponse>;
};

export default function FormDialog({
  open,
  onOpenChange,
  title,
  description,
  errorMessage,
  fields,
  trigger,
  onSave,
}: Props) {
  const { translate } = useI18n();
  const formId = useId();
  const [hasError, setHasError] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleOpenChange(nextOpen: boolean) {
    onOpenChange(nextOpen);
    setHasError(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const response = await onSave(formData);
      if (response.status === "success") handleOpenChange(false);
      else setHasError(true);
    });
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}

      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {fields.map((field) => {
              const id = `${field.name}-${formId}`;
              const isNumber = field.type === "number";

              return (
                <div
                  key={field.name}
                  className={isNumber ? "space-y-2" : "col-span-2 space-y-2"}
                >
                  <FieldLabel htmlFor={id} optional={field.optional}>
                    {field.label}
                  </FieldLabel>
                  <Input
                    id={id}
                    name={field.name}
                    defaultValue={field.defaultValue ?? ""}
                    required={!field.optional}
                    {...(isNumber && { type: "number", min: 0, step: "any" })}
                  />
                </div>
              );
            })}
          </div>

          {hasError && <AlertMessage>{errorMessage}</AlertMessage>}

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                {translate("diet.form.discard")}
              </Button>
            </DialogClose>
            <Button type="submit" isLoading={isPending}>
              {translate("diet.form.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
