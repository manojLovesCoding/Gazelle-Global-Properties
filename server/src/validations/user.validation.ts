import { z } from "zod";

import { USER_ROLES } from "../types/auth.types.js";

export const createUserSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name cannot exceed 100 characters."),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please provide a valid email address."),

  password: z
    .string()
    .min(12, "Password must be at least 12 characters.")
    .max(128, "Password cannot exceed 128 characters."),

  role: z.enum(USER_ROLES).refine((role) => role !== "admin", {
    message: "Admin accounts cannot be created through this endpoint.",
  }),

  phone: z
    .string()
    .trim()
    .max(20, "Phone number cannot exceed 20 characters.")
    .optional(),
});

export const updateUserSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters.")
      .max(100, "Name cannot exceed 100 characters.")
      .optional(),

    email: z
      .string()
      .trim()
      .toLowerCase()
      .email("Please provide a valid email address.")
      .optional(),

    phone: z
      .string()
      .trim()
      .max(20, "Phone number cannot exceed 20 characters.")
      .nullable()
      .optional(),

    avatar: z
      .string()
      .trim()
      .max(2048, "Avatar URL is too long.")
      .nullable()
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided.",
  });

export const updateUserStatusSchema = z.object({
  isActive: z.boolean({
    error: "Account status must be true or false.",
  }),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type UpdateUserStatusInput = z.infer<typeof updateUserStatusSchema>;
