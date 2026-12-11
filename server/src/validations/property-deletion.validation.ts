import { z } from "zod";

export const deletePropertySchema = z.object({
  confirmation: z.literal("DELETE"),
});

export type DeletePropertyInput = z.infer<
  typeof deletePropertySchema
>;