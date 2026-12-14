import { z } from "zod";

import {
  PROPERTY_PURPOSES,
  PROPERTY_CATEGORIES,
  PROPERTY_TYPES,
  PROPERTY_STATUSES,
  FURNISHING_TYPES,
  FACING_DIRECTIONS,
} from "../types/property.types.js";

const priceSchema = z.object({
  amount: z.number().positive("Price must be greater than zero."),
  currency: z.string().trim().length(3).default("INR"),
  frequency: z.enum(["one_time", "monthly", "yearly"]),
  negotiable: z.boolean().default(false),
});

const locationSchema = z.object({
  address: z.string().trim().min(5).max(300),
  locality: z.string().trim().min(2).max(100),
  city: z.string().trim().min(2).max(100).default("Bengaluru"),
  state: z.string().trim().min(2).max(100).default("Karnataka"),
  country: z.string().trim().min(2).max(100).default("India"),
  postalCode: z.string().trim().max(12).optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
});

const areaSchema = z.object({
  carpetArea: z.number().positive().optional(),
  builtUpArea: z.number().positive().optional(),
  superBuiltUpArea: z.number().positive().optional(),
  plotArea: z.number().positive().optional(),
  unit: z.enum(["sqft", "sqm"]).default("sqft"),
});

const imageSchema = z.object({
  url: z.string().url("Please provide a valid image URL."),
  publicId: z.string().trim().optional(),
  alt: z.string().trim().max(200).optional(),
  isPrimary: z.boolean().default(false),
  order: z.number().int().min(0).default(0),
});

export const createPropertySchema = z.object({
  title: z.string().trim().min(5).max(150),
  description: z.string().trim().min(20).max(10000),

  purpose: z.enum(PROPERTY_PURPOSES),
  category: z.enum(PROPERTY_CATEGORIES),
  propertyType: z.enum(PROPERTY_TYPES),

  price: priceSchema,
  location: locationSchema,
  area: areaSchema,

  bedrooms: z.number().int().min(0).optional(),
  bathrooms: z.number().int().min(0).optional(),
  balconies: z.number().int().min(0).optional(),

  furnishing: z.enum(FURNISHING_TYPES).optional(),
  facing: z.enum(FACING_DIRECTIONS).optional(),

  floorNumber: z.number().int().min(0).optional(),
  totalFloors: z.number().int().min(0).optional(),
  parkingSpaces: z.number().int().min(0).optional(),

  amenities: z.array(z.string().trim().min(1).max(100)).max(50).default([]),

  images: z.array(imageSchema).max(30).default([]),

  assignedAgent: z
    .string()
    .regex(/^[a-f\d]{24}$/i)
    .optional(),

  isFeatured: z.boolean().default(false),
});

// Keep the base schema separate so .omit() is applied
// before .refine(), as required by Zod 4.
const baseUpdatePropertySchema = createPropertySchema.partial();

export const updatePropertySchema = baseUpdatePropertySchema
  .extend({
    assignedAgent: z
      .string()
      .regex(/^[a-f\d]{24}$/i)
      .nullable()
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided.",
  });

// Agents cannot change agent assignment or featured status.
export const updatePropertyByAgentSchema = baseUpdatePropertySchema
  .omit({
    assignedAgent: true,
    isFeatured: true,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided.",
  });

export const updatePropertyStatusSchema = z.object({
  status: z.enum(PROPERTY_STATUSES),
});

export type CreatePropertyInput = z.infer<typeof createPropertySchema>;

export type UpdatePropertyInput = z.infer<typeof updatePropertySchema>;

export type UpdatePropertyByAgentInput = z.infer<
  typeof updatePropertyByAgentSchema
>;

export type UpdatePropertyStatusInput = z.infer<
  typeof updatePropertyStatusSchema
>;
