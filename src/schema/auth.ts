import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(8, "Minimum of 8 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;
