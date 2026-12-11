
import { z } from "zod";

import {
  PROPERTY_PURPOSES,
  PROPERTY_CATEGORIES,
  PROPERTY_TYPES,
} from "../types/property.types.js";

const optionalNumber = (min: number, max?: number) =>
  z.preprocess(
    (value) =>
      value === "" || value === undefined || value === null
        ? undefined
        : Number(value),
    max === undefined
      ? z.number().min(min).optional()
      : z.number().min(min).max(max).optional(),
  );

const optionalBoolean = z.preprocess((value) => {
  if (value === "" || value === undefined || value === null) {
    return undefined;
  }

  if (value === "true" || value === true) return true;
  if (value === "false" || value === false) return false;

  return value;
}, z.boolean().optional());

export const publicPropertyQuerySchema = z
  .object({
    search: z.string().trim().max(150).optional(),

    purpose: z.enum(PROPERTY_PURPOSES).optional(),

    category: z.enum(PROPERTY_CATEGORIES).optional(),

    propertyType: z.enum(PROPERTY_TYPES).optional(),

    city: z.string().trim().min(2).max(100).optional(),

    locality: z.string().trim().min(2).max(100).optional(),

    minPrice: optionalNumber(0),

    maxPrice: optionalNumber(0),

    bedrooms: optionalNumber(0, 20),

    isFeatured: optionalBoolean,

    page: z.preprocess(
      (value) =>
        value === "" || value === undefined ? 1 : Number(value),
      z.number().int().min(1).default(1),
    ),

    limit: z.preprocess(
      (value) =>
        value === "" || value === undefined ? 12 : Number(value),
      z.number().int().min(1).max(50).default(12),
    ),

    sortBy: z
      .enum(["createdAt", "price"])
      .default("createdAt"),

    sortOrder: z
      .enum(["asc", "desc"])
      .default("desc"),
  })
  .refine(
    (data) =>
      data.minPrice === undefined ||
      data.maxPrice === undefined ||
      data.minPrice <= data.maxPrice,
    {
      message: "Minimum price cannot exceed maximum price.",
      path: ["minPrice"],
    },
  );

export type PublicPropertyQueryInput = z.infer<
  typeof publicPropertyQuerySchema
>;
