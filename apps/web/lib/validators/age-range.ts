import { z } from "zod";

/** RM-07 : tranche d'âge affichée, minimum 18 ans révolus côté recherche. */
export const ageRangeBoundsSchema = z
  .object({
    min: z.number().int().min(18).max(70),
    max: z.number().int().min(18).max(70),
  })
  .refine((v) => v.min <= v.max, { message: "min_must_be_lte_max" });

export type AgeRangeBounds = z.infer<typeof ageRangeBoundsSchema>;
