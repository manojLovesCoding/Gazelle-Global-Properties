
import { z } from "zod";

import {
  ENQUIRY_PURPOSES,
  ENQUIRY_STATUSES,
} from "../types/enquiry.types.js";

const objectIdSchema = z
  .string()
  .regex(/^[a-f\d]{24}$/i, "Invalid property ID.");

export const createEnquirySchema = z
  .object({
    property: objectIdSchema.nullable().optional(),

    customerName: z
      .string()
      .trim()
      .min(2, "Customer name must contain at least 2 characters.")
      .max(100, "Customer name cannot exceed 100 characters."),

    email: z
      .string()
      .trim()
      .email("Please provide a valid email address.")
      .max(254, "Email cannot exceed 254 characters."),

    phone: z
      .string()
      .trim()
      .regex(
        /^\+?[0-9\s()-]{7,20}$/,
        "Please provide a valid phone number.",
      ),

    message: z
      .string()
      .trim()
      .min(10, "Enquiry message must contain at least 10 characters.")
      .max(2000, "Enquiry message cannot exceed 2000 characters."),

    purpose: z.enum(ENQUIRY_PURPOSES),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (data.purpose === "general") {
      if (data.property !== undefined && data.property !== null) {
        ctx.addIssue({
          code: "custom",
          path: ["property"],
          message: "General enquiries must not reference a property.",
        });
      }

      return;
    }

    if (!data.property) {
      ctx.addIssue({
        code: "custom",
        path: ["property"],
        message: "A valid property ID is required for property enquiries.",
      });
    }
  });

export const updateEnquirySchema = z.object({
  status: z.enum(ENQUIRY_STATUSES).optional(),

  internalNotes: z
    .string()
    .trim()
    .max(5000, "Internal notes cannot exceed 5000 characters.")
    .optional(),
}).strict().refine(
  (data) =>
    data.status !== undefined ||
    data.internalNotes !== undefined,
  "At least one field must be provided.",
);

export const assignEnquirySchema = z.object({
  assignedAgent: objectIdSchema.nullable(),
}).strict();

export const enquiryQuerySchema = z.object({
  search: z.string().trim().max(100).optional(),

  status: z.enum(ENQUIRY_STATUSES).optional(),

  purpose: z.enum(ENQUIRY_PURPOSES).optional(),

  property: objectIdSchema.optional(),

  assignedAgent: objectIdSchema.optional(),

  page: z.coerce.number().int().min(1).default(1),

  limit: z.coerce.number().int().min(1).max(100).default(20),

  sortBy: z
    .enum(["createdAt", "updatedAt"])
    .default("createdAt"),

  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});
