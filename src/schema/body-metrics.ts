import { z } from "zod";

export const GENDERS = ["MALE", "FEMALE"] as const;

export type Gender = (typeof GENDERS)[number];

export type BodyMetrics = {
  id: string;
  age: number;
  height: number;
  weight: number;
  gender: Gender;
  waist: number;
  neck: number;
  hip: number | null;
  createdAt: string;
  updatedAt: string;
  userId: string;
};

// A API devolve um objeto vazio quando o usuário ainda não tem registros
export type BodyMetricsAverage = Partial<
  Record<
    "height" | "weight" | "waist" | "neck" | "hip" | "bodyFat",
    number | null
  >
> & { gender?: Gender };

export const BODY_METRICS_LIMITS = {
  age: { min: 1, max: 120 },
  height: { min: 100, max: 250 },
  weight: { min: 20, max: 400 },
  waist: { min: 30, max: 300 },
  neck: { min: 15, max: 100 },
  hip: { min: 30, max: 300 },
} as const;

const measure = (name: keyof typeof BODY_METRICS_LIMITS) =>
  z.coerce
    .number()
    .int()
    .min(BODY_METRICS_LIMITS[name].min)
    .max(BODY_METRICS_LIMITS[name].max);

export const bodyMetricsSchema = z
  .object({
    age: measure("age"),
    height: measure("height"),
    weight: measure("weight"),
    gender: z.enum(GENDERS, "Gender is required"),
    waist: measure("waist"),
    neck: measure("neck"),
    hip: measure("hip").nullable(),
    userId: z.string().trim().min(1, "User ID is required"),
  })
  .refine((data) => data.waist > data.neck, {
    path: ["waist"],
    message: "Waist must be larger than neck",
  })
  .refine((data) => data.gender === "MALE" || data.hip !== null, {
    path: ["hip"],
    message: "Hip is required",
  });

export type BodyMetricsInput = z.infer<typeof bodyMetricsSchema>;
