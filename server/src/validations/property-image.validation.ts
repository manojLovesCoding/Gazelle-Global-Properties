
import { z } from "zod";

export const updatePrimaryPropertyImageSchema = z.object({
  publicId: z.string().trim().min(1, "Image public ID is required."),
});

export const reorderPropertyImagesSchema = z.object({
  images: z
    .array(
      z.object({
        publicId: z.string().trim().min(1),
        order: z.number().int().min(0),
      }),
    )
    .min(1, "At least one image is required.")
    .refine(
      (images) =>
        new Set(images.map((image) => image.publicId)).size ===
        images.length,
      "Duplicate image public IDs are not allowed.",
    )
    .refine(
      (images) =>
        new Set(images.map((image) => image.order)).size ===
        images.length,
      "Duplicate image order values are not allowed.",
    )
    .refine(
      (images) => {
        const orders = images
          .map((image) => image.order)
          .sort((a, b) => a - b);

        return orders.every((order, index) => order === index);
      },
      "Image order values must be consecutive, starting from 0.",
    ),
});
