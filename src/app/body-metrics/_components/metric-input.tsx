"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BODY_METRICS_LIMITS } from "@/schema/body-metrics";

type Props = {
  name: keyof typeof BODY_METRICS_LIMITS;
  label: string;
  unit: string;
  optionalLabel?: string;
  defaultValue?: number;
  placeholder?: string;
};

export default function MetricInput({
  name,
  label,
  unit,
  optionalLabel,
  defaultValue,
  placeholder,
}: Props) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>
        {label}
        {optionalLabel && (
          <span className="font-normal text-muted-foreground">
            ({optionalLabel})
          </span>
        )}
      </Label>
      <div className="relative">
        <Input
          id={name}
          name={name}
          type="number"
          inputMode="numeric"
          step={1}
          {...BODY_METRICS_LIMITS[name]}
          required={!optionalLabel}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className="h-10 pr-14"
        />
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
    </div>
  );
}
