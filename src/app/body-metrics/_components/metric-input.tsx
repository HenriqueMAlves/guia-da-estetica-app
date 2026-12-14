"use client";

import FieldLabel from "@/components/field-label";
import { Input } from "@/components/ui/input";
import { BODY_METRICS_LIMITS } from "@/schema/body-metrics";

type Props = {
  name: keyof typeof BODY_METRICS_LIMITS;
  label: string;
  unit: string;
  optional?: boolean;
  defaultValue?: number;
  placeholder?: string;
};

export default function MetricInput({
  name,
  label,
  unit,
  optional,
  defaultValue,
  placeholder,
}: Props) {
  return (
    <div className="space-y-2">
      <FieldLabel htmlFor={name} optional={optional}>
        {label}
      </FieldLabel>
      <div className="relative">
        <Input
          id={name}
          name={name}
          type="number"
          inputMode="numeric"
          step={1}
          {...BODY_METRICS_LIMITS[name]}
          required={!optional}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className="pr-14"
        />
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
    </div>
  );
}
