"use client";

import { ComponentProps } from "react";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/i18n/locale-provider";

export default function FieldLabel({
  optional,
  children,
  ...props
}: ComponentProps<typeof Label> & { optional?: boolean }) {
  const { translate } = useI18n();

  return (
    <Label {...props}>
      {children}
      {optional && (
        <span className="font-normal text-muted-foreground">
          ({translate("common.optional")})
        </span>
      )}
    </Label>
  );
}
