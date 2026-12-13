import { BodyMetrics } from "@/schema/body-metrics";

// Mesma fórmula de calculateBodyFat na API, que só a expõe como média do usuário
export function calculateBodyFat({
  gender,
  waist,
  neck,
  height,
  hip,
}: Pick<BodyMetrics, "gender" | "waist" | "neck" | "height" | "hip">):
  number | null {
  if (gender === "FEMALE" && !hip) return null;

  const density =
    gender === "MALE"
      ? 1.0324 -
        0.19077 * Math.log10(waist - neck) +
        0.15456 * Math.log10(height)
      : 1.29579 -
        0.35004 * Math.log10(waist + (hip ?? 0) - neck) +
        0.221 * Math.log10(height);
  const bodyFat = 495 / density - 450;

  return Number.isFinite(bodyFat) ? Number(bodyFat.toFixed(2)) : null;
}
