
import { z } from "zod";

export const publicPropertySlugSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3, "Property slug must contain at least 3 characters.")
    .max(180, "Property slug cannot exceed 180 characters.")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Invalid property slug format.",
    ),
});

export type PublicPropertySlugInput = z.infer<
  typeof publicPropertySlugSchema
>;
