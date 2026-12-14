import type { RequestHandler } from "express";
import { isValidObjectId } from "mongoose";

import Property, { type IProperty } from "../models/Property.js";
import ApiError from "../utils/ApiError.js";

import {
  uploadPropertyImage,
  deletePropertyImage,
} from "../services/cloudinary.service.js";

import {
  updatePrimaryPropertyImageSchema,
  reorderPropertyImagesSchema,
} from "../validations/property-image.validation.js";

type PropertyImage = IProperty["images"][number];

const MAX_PROPERTY_IMAGES = 30;

export const uploadPropertyImages: RequestHandler = async (req, res, next) => {
  const uploadedImages: {
    url: string;
    publicId: string;
  }[] = [];

  try {
    if (!req.user) {
      throw new ApiError(401, "Authentication required.");
    }

    const { id } = req.params;

    if (!id || !isValidObjectId(id)) {
      throw new ApiError(400, "Invalid property ID.");
    }

    const files = req.files;

    if (!Array.isArray(files) || files.length === 0) {
      throw new ApiError(400, "Please upload at least one image.");
    }

    const filter: Record<string, unknown> = {
      _id: id,
      isDeleted: { $ne: true },
    };

    if (req.user.role === "agent") {
      filter.assignedAgent = req.user.id;
    }

    const property = await Property.findOne(filter);

    if (!property) {
      throw new ApiError(404, "Property not found.");
    }

    if (property.images.length + files.length > MAX_PROPERTY_IMAGES) {
      throw new ApiError(
        400,
        `A property cannot have more than ${MAX_PROPERTY_IMAGES} images.`,
      );
    }

    const hasPrimaryImage = property.images.some(
      (image: PropertyImage) => image.isPrimary,
    );

    let nextOrder =
      property.images.length > 0
        ? Math.max(
            ...property.images.map((image: PropertyImage) => image.order),
          ) + 1
        : 0;

    for (const file of files) {
      const uploaded = await uploadPropertyImage(file.buffer);

      uploadedImages.push(uploaded);

      property.images.push({
        url: uploaded.url,
        publicId: uploaded.publicId,
        isPrimary: !hasPrimaryImage && uploadedImages.length === 1,
        order: nextOrder,
      });

      nextOrder += 1;
    }

    property.updatedBy = req.user.id;

    await property.save();

    res.status(201).json({
      success: true,
      message: "Property images uploaded successfully.",
      data: { images: property.images },
    });
  } catch (error) {
    for (const image of uploadedImages) {
      try {
        await deletePropertyImage(image.publicId);
      } catch {
        // Preserve the original error if cleanup also fails.
      }
    }

    next(error);
  }
};

// Set one image as the primary property image.
export const setPrimaryPropertyImage: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    if (!req.user) {
      throw new ApiError(401, "Authentication required.");
    }

    const { id } = req.params;

    if (!id || !isValidObjectId(id)) {
      throw new ApiError(400, "Invalid property ID.");
    }

    const validation = updatePrimaryPropertyImageSchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues[0]?.message ?? "Invalid image data.",
      );
    }

    const filter: Record<string, unknown> = {
      _id: id,
      isDeleted: { $ne: true },
    };

    if (req.user.role === "agent") {
      filter.assignedAgent = req.user.id;
    }

    const property = await Property.findOne(filter);

    if (!property) {
      throw new ApiError(404, "Property not found.");
    }

    const targetPublicId = validation.data.publicId;

    const targetImage = property.images.find(
      (image: PropertyImage) => image.publicId === targetPublicId,
    );

    if (!targetImage) {
      throw new ApiError(404, "Property image not found.");
    }

    property.images.forEach((image: PropertyImage) => {
      image.isPrimary = image.publicId === targetPublicId;
    });

    property.updatedBy = req.user.id;

    await property.save();

    res.status(200).json({
      success: true,
      message: "Primary property image updated successfully.",
      data: { images: property.images },
    });
  } catch (error) {
    next(error);
  }
};

// Reorder property images.
export const reorderPropertyImages: RequestHandler = async (req, res, next) => {
  try {
    if (!req.user) {
      throw new ApiError(401, "Authentication required.");
    }

    const { id } = req.params;

    if (!id || !isValidObjectId(id)) {
      throw new ApiError(400, "Invalid property ID.");
    }

    const validation = reorderPropertyImagesSchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues[0]?.message ?? "Invalid image order.",
      );
    }

    const filter: Record<string, unknown> = {
      _id: id,
      isDeleted: { $ne: true },
    };

    if (req.user.role === "agent") {
      filter.assignedAgent = req.user.id;
    }

    const property = await Property.findOne(filter);

    if (!property) {
      throw new ApiError(404, "Property not found.");
    }

    if (validation.data.images.length !== property.images.length) {
      throw new ApiError(
        400,
        "The reorder request must include every property image exactly once.",
      );
    }

    const requestedPublicIds = new Set(
      validation.data.images.map((image) => image.publicId),
    );

    const existingPublicIds = new Set(
      property.images.map((image: PropertyImage) => image.publicId),
    );

    if (
      requestedPublicIds.size !== existingPublicIds.size ||
      [...requestedPublicIds].some(
        (publicId) => !existingPublicIds.has(publicId),
      )
    ) {
      throw new ApiError(
        400,
        "The reorder request contains missing or invalid property images.",
      );
    }

    validation.data.images.forEach((requestedImage) => {
      const image = property.images.find(
        (item: PropertyImage) => item.publicId === requestedImage.publicId,
      );

      if (image) {
        image.order = requestedImage.order;
      }
    });

    property.updatedBy = req.user.id;

    await property.save();

    const sortedImages = [...property.images].sort(
      (a: PropertyImage, b: PropertyImage) => a.order - b.order,
    );

    res.status(200).json({
      success: true,
      message: "Property images reordered successfully.",
      data: { images: sortedImages },
    });
  } catch (error) {
    next(error);
  }
};

// Delete one property image from Cloudinary and MongoDB.

// Delete one property image from MongoDB, then clean up Cloudinary.
export const deletePropertyImageById: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    if (!req.user) {
      throw new ApiError(401, "Authentication required.");
    }

    const { id } = req.params;

    if (!id || !isValidObjectId(id)) {
      throw new ApiError(400, "Invalid property ID.");
    }

    const publicId =
      typeof req.body?.publicId === "string" ? req.body.publicId.trim() : "";

    if (!publicId) {
      throw new ApiError(400, "Image public ID is required.");
    }

    const filter: Record<string, unknown> = {
      _id: id,
      isDeleted: { $ne: true },
    };

    if (req.user.role === "agent") {
      filter.assignedAgent = req.user.id;
    }

    const property = await Property.findOne(filter);

    if (!property) {
      throw new ApiError(404, "Property not found.");
    }

    const imageIndex = property.images.findIndex(
      (image: PropertyImage) => image.publicId === publicId,
    );

    if (imageIndex === -1) {
      throw new ApiError(404, "Property image not found.");
    }

    const image = property.images[imageIndex];

    if (!image) {
      throw new ApiError(404, "Property image not found.");
    }

    const wasPrimary = image.isPrimary;

    // Update MongoDB before deleting the remote Cloudinary asset.
    property.images.splice(imageIndex, 1);

    // Promote the first remaining image if the primary was deleted.
    if (wasPrimary && property.images.length > 0) {
      const nextPrimary = [...property.images].sort(
        (a: PropertyImage, b: PropertyImage) => a.order - b.order,
      )[0];

      if (nextPrimary) {
        property.images.forEach((item: PropertyImage) => {
          item.isPrimary = item.publicId === nextPrimary.publicId;
        });
      }
    }

    property.updatedBy = req.user.id;

    // If this save fails, Cloudinary is left untouched.
    await property.save();

    // Cloudinary cleanup happens only after MongoDB succeeds.
    // A cleanup failure must not undo the successful database update.
    try {
      await deletePropertyImage(publicId);
    } catch (cleanupError) {
      console.error(
        "Property image was removed from MongoDB, but Cloudinary cleanup failed.",
        {
          propertyId: id,
          publicId,
          error: cleanupError,
        },
      );
    }

    res.status(200).json({
      success: true,
      message: "Property image deleted successfully.",
      data: { images: property.images },
    });
  } catch (error) {
    next(error);
  }
};
