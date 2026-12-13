
import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .max(2048)
  .refine(
    (value) => value === "" || z.url().safeParse(value).success,
    "Please enter a valid URL.",
  );

const optionalEmail = z
  .string()
  .trim()
  .max(254)
  .refine(
    (value) =>
      value === "" || z.email().safeParse(value).success,
    "Please enter a valid email address.",
  )
  .transform((value) => value.toLowerCase());

const companyProfileSchema = z.object({
  companyName: z.string().trim().min(2).max(150),
  tagline: z.string().trim().max(200),
  description: z.string().trim().max(2000),
  logo: optionalUrl,
  websiteUrl: optionalUrl,
});

const businessContactSchema = z.object({
  phone: z.string().trim().max(20),
  email: optionalEmail,
  whatsapp: z.string().trim().max(20),
  address: z.string().trim().max(500),
  city: z.string().trim().max(100),
  state: z.string().trim().max(100),
  country: z.string().trim().max(100),
  postalCode: z.string().trim().max(20),
  googleMapsUrl: optionalUrl,
});

const socialMediaSchema = z.object({
  instagram: optionalUrl,
  facebook: optionalUrl,
  linkedin: optionalUrl,
  youtube: optionalUrl,
});

const emailSettingsSchema = z.object({
  senderName: z.string().trim().min(2).max(150),
  senderEmail: optionalEmail,
  notifyAdminOnEnquiry: z.boolean(),
  sendCustomerEnquiryConfirmation: z.boolean(),
});

const notificationSettingsSchema = z.object({
  newEnquiryNotification: z.boolean(),
  customerConfirmation: z.boolean(),
  adminEmailNotifications: z.boolean(),
});

const generalSettingsSchema = z.object({
  currency: z.enum(["INR", "USD", "GBP", "EUR", "AED"]),
  currencySymbol: z.string().trim().min(1).max(5),
  timezone: z.string().trim().min(1).max(100),
  language: z.enum(["en"]),
  dateFormat: z.enum([
    "DD/MM/YYYY",
    "MM/DD/YYYY",
    "YYYY-MM-DD",
  ]),
});

export const updateSettingsSchema = z
  .object({
    companyProfile: companyProfileSchema.optional(),
    businessContact: businessContactSchema.optional(),
    socialMedia: socialMediaSchema.optional(),
    emailSettings: emailSettingsSchema.optional(),
    notificationSettings: notificationSettingsSchema.optional(),
    generalSettings: generalSettingsSchema.optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one settings section must be provided.",
  );

export type UpdateSettingsInput = z.infer<
  typeof updateSettingsSchema
>;
