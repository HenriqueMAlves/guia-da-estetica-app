"use client";

import { FormEvent, useState, useTransition } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/i18n/locale-provider";
import { BodyMetrics, GENDERS } from "@/schema/body-metrics";
import { createBodyMetrics } from "../actions";
import MetricInput from "./metric-input";

type Feedback = "success" | "error" | "waistError";

export default function BodyMetricsForm({ latest }: { latest?: BodyMetrics }) {
  const { translate } = useI18n();
  const [gender, setGender] = useState<string>(latest?.gender ?? "");
  const [feedback, setFeedback] = useState<Feedback>();
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setFeedback(undefined);

    startTransition(async () => {
      const response = await createBodyMetrics(formData);
      if (response.status === "success") {
        // Sexo, idade e altura ficam para o próximo registro
        for (const name of ["weight", "waist", "neck", "hip"]) {
          (form.elements.namedItem(name) as HTMLInputElement).value = "";
        }
        setFeedback("success");
        return;
      }

      const isWaistError = response.errors && "waist" in response.errors;
      setFeedback(isWaistError ? "waistError" : "error");
    });
  }

  const lastValue = (value?: number | null) =>
    value == null
      ? undefined
      : translate("bodyMetrics.form.lastValue", { value });

  return (
    <Card>
      <CardHeader>
        <CardTitle>{translate("bodyMetrics.form.title")}</CardTitle>
        <CardDescription>
          {translate("bodyMetrics.form.description")}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="gender">
                {translate("bodyMetrics.fields.gender")}
              </Label>
              <Select
                name="gender"
                value={gender}
                onValueChange={setGender}
                required
              >
                <SelectTrigger
                  id="gender"
                  className="w-full data-[size=default]:h-10"
                >
                  <SelectValue
                    placeholder={translate(
                      "bodyMetrics.form.genderPlaceholder",
                    )}
                  />
                </SelectTrigger>
                <SelectContent>
                  {GENDERS.map((value) => (
                    <SelectItem key={value} value={value}>
                      {translate(`bodyMetrics.genders.${value}`)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <MetricInput
              name="age"
              label={translate("bodyMetrics.fields.age")}
              unit={translate("bodyMetrics.form.years")}
              defaultValue={latest?.age}
            />
            <MetricInput
              name="height"
              label={translate("bodyMetrics.fields.height")}
              unit="cm"
              defaultValue={latest?.height}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricInput
              name="weight"
              label={translate("bodyMetrics.fields.weight")}
              unit="kg"
              placeholder={lastValue(latest?.weight)}
            />
            <MetricInput
              name="waist"
              label={translate("bodyMetrics.fields.waist")}
              unit="cm"
              placeholder={lastValue(latest?.waist)}
            />
            <MetricInput
              name="neck"
              label={translate("bodyMetrics.fields.neck")}
              unit="cm"
              placeholder={lastValue(latest?.neck)}
            />
            <MetricInput
              name="hip"
              label={translate("bodyMetrics.fields.hip")}
              unit="cm"
              optionalLabel={
                gender === "FEMALE"
                  ? undefined
                  : translate("bodyMetrics.form.optional")
              }
              placeholder={lastValue(latest?.hip)}
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-4">
            {feedback && (
              <p
                role={feedback === "success" ? "status" : "alert"}
                className={
                  feedback === "success"
                    ? "text-sm"
                    : "text-sm text-destructive"
                }
              >
                {translate(`bodyMetrics.form.${feedback}`)}
              </p>
            )}
            <Button type="submit" size="lg" disabled={isPending}>
              <Save className="size-4" />
              {translate("bodyMetrics.form.save")}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
