import type { RequestHandler } from "express";
import { isValidObjectId } from "mongoose";

import User from "../models/User.js";
import Property from "../models/Property.js";
import ApiError from "../utils/ApiError.js";
import { generatePropertySlug } from "../utils/slug.js";
import {
  createPropertySchema,
  updatePropertySchema,
  updatePropertyByAgentSchema,
  updatePropertyStatusSchema,
} from "../validations/property.validation.js";
import { deletePropertySchema } from "../validations/property-deletion.validation.js";
import {
  PROPERTY_PURPOSES,
  PROPERTY_CATEGORIES,
  PROPERTY_TYPES,
  PROPERTY_STATUSES,
  type PropertyStatus,
} from "../types/property.types.js";

const ALLOWED_STATUS_TRANSITIONS: Record<PropertyStatus, PropertyStatus[]> = {
  draft: ["published", "archived"],
  published: ["under_offer", "sold", "rented", "leased", "archived"],
  under_offer: ["published", "sold", "archived"],
  sold: ["archived"],
  rented: ["archived"],
  leased: ["archived"],
  archived: ["draft"],
};

export const createProperty: RequestHandler = async (req, res, next) => {
  try {
    const validation = createPropertySchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" "),
      );
    }

    if (!req.user) {
      throw new ApiError(401, "Authentication required.");
    }

    const { assignedAgent, ...propertyData } = validation.data;

    if (assignedAgent) {
      const agent = await User.findOne({
        _id: assignedAgent,
        role: "agent",
        isActive: true,
      });

      if (!agent) {
        throw new ApiError(
          400,
          "The assigned agent does not exist or is inactive.",
        );
      }
    }

    const slug = await generatePropertySlug(propertyData.title);

    const property = await Property.create({
      ...propertyData,
      slug,
      assignedAgent,
      createdBy: req.user.id,
      status: "draft",
    });

    res.status(201).json({
      success: true,
      message: "Property created successfully as a draft.",
      data: {
        property,
      },
    });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === 11000) {
      next(new ApiError(409, "A property with this slug already exists."));
      return;
    }

    next(error);
  }
};

export const getProperties: RequestHandler = async (req, res, next) => {
  try {
    if (!req.user) {
      throw new ApiError(401, "Authentication required.");
    }

    const {
      page: pageValue,
      limit: limitValue,
      search: searchValue,
      purpose,
      category,
      propertyType,
      status,
      city,
      locality,
    } = req.query;

    const page = pageValue === undefined ? 1 : Number(pageValue);
    const limit = limitValue === undefined ? 10 : Number(limitValue);

    if (
      (typeof pageValue !== "undefined" && typeof pageValue !== "string") ||
      (typeof limitValue !== "undefined" && typeof limitValue !== "string") ||
      (typeof searchValue !== "undefined" && typeof searchValue !== "string") ||
      (typeof purpose !== "undefined" && typeof purpose !== "string") ||
      (typeof category !== "undefined" && typeof category !== "string") ||
      (typeof propertyType !== "undefined" &&
        typeof propertyType !== "string") ||
      (typeof status !== "undefined" && typeof status !== "string") ||
      (typeof city !== "undefined" && typeof city !== "string") ||
      (typeof locality !== "undefined" && typeof locality !== "string")
    ) {
      throw new ApiError(400, "Invalid query parameters.");
    }

    if (
      !Number.isInteger(page) ||
      page < 1 ||
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > 100
    ) {
      throw new ApiError(400, "Invalid pagination parameters.");
    }

    const filter: Record<string, unknown> = {
      isDeleted: { $ne: true },
    };

    // Agents can only see their assigned properties.
    if (req.user.role === "agent") {
      filter.assignedAgent = req.user.id;
    }

    if (
      typeof purpose === "string" &&
      !PROPERTY_PURPOSES.includes(purpose as (typeof PROPERTY_PURPOSES)[number])
    ) {
      throw new ApiError(400, "Invalid property purpose.");
    }

    if (
      typeof category === "string" &&
      !PROPERTY_CATEGORIES.includes(
        category as (typeof PROPERTY_CATEGORIES)[number],
      )
    ) {
      throw new ApiError(400, "Invalid property category.");
    }

    if (
      typeof propertyType === "string" &&
      !PROPERTY_TYPES.includes(propertyType as (typeof PROPERTY_TYPES)[number])
    ) {
      throw new ApiError(400, "Invalid property type.");
    }

    if (
      typeof status === "string" &&
      !PROPERTY_STATUSES.includes(status as (typeof PROPERTY_STATUSES)[number])
    ) {
      throw new ApiError(400, "Invalid property status.");
    }

    if (typeof purpose === "string") filter.purpose = purpose;
    if (typeof category === "string") filter.category = category;
    if (typeof propertyType === "string") filter.propertyType = propertyType;
    if (typeof status === "string") filter.status = status;

    if (typeof city === "string" && city.trim()) {
      filter["location.city"] = new RegExp(
        `^${city.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
        "i",
      );
    }

    if (typeof locality === "string" && locality.trim()) {
      filter["location.locality"] = new RegExp(
        `^${locality.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
        "i",
      );
    }

    if (typeof searchValue === "string" && searchValue.trim()) {
      const escapedSearch = searchValue
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      const searchRegex = new RegExp(escapedSearch, "i");

      filter.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { slug: searchRegex },
        { "location.locality": searchRegex },
        { "location.city": searchRegex },
      ];
    }

    const skip = (page - 1) * limit;

    const [properties, totalProperties] = await Promise.all([
      Property.find(filter)
        .populate("assignedAgent", "name email phone")
        .populate("createdBy", "name email role")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      Property.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: "Properties retrieved successfully.",
      data: {
        properties,
        pagination: {
          currentPage: page,
          limit,
          totalProperties,
          totalPages: Math.ceil(totalProperties / limit),
          hasNextPage: page * limit < totalProperties,
          hasPreviousPage: page > 1,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getPropertyById: RequestHandler = async (req, res, next) => {
  try {
    if (!req.user) {
      throw new ApiError(401, "Authentication required.");
    }

    const { id } = req.params;

    if (!id || !isValidObjectId(id)) {
      throw new ApiError(400, "Invalid property ID.");
    }

    const filter: Record<string, unknown> = {
      _id: id,
      isDeleted: { $ne: true },
    };

    // Agents can access only properties assigned to them.
    if (req.user.role === "agent") {
      filter.assignedAgent = req.user.id;
    }

    const property = await Property.findOne(filter)
      .populate("assignedAgent", "name email phone")
      .populate("createdBy", "name email role")
      .populate("updatedBy", "name email role");

    if (!property) {
      throw new ApiError(404, "Property not found.");
    }

    res.status(200).json({
      success: true,
      message: "Property retrieved successfully.",
      data: {
        property,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateProperty: RequestHandler = async (req, res, next) => {
  try {
    if (!req.user) {
      throw new ApiError(401, "Authentication required.");
    }

    const { id } = req.params;

    if (!id || !isValidObjectId(id)) {
      throw new ApiError(400, "Invalid property ID.");
    }

    // Property status must be changed through a separate endpoint.
    if (
      typeof req.body === "object" &&
      req.body !== null &&
      "status" in req.body
    ) {
      throw new ApiError(
        400,
        "Property status must be updated through the status endpoint.",
      );
    }

    // Agents cannot reassign properties or change featured status.
    if (req.user.role === "agent") {
      if (
        typeof req.body === "object" &&
        req.body !== null &&
        ("assignedAgent" in req.body || "isFeatured" in req.body)
      ) {
        throw new ApiError(
          403,
          "Agents cannot change property assignment or featured status.",
        );
      }
    }

    const validation =
      req.user.role === "agent"
        ? updatePropertyByAgentSchema.safeParse(req.body)
        : updatePropertySchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" "),
      );
    }

    const filter: Record<string, unknown> = {
      _id: id,
      isDeleted: { $ne: true },
    };

    // Agents can update only their assigned properties.
    if (req.user.role === "agent") {
      filter.assignedAgent = req.user.id;
    }

    const property = await Property.findOne(filter);

    if (!property) {
      throw new ApiError(404, "Property not found.");
    }

    // Validate agent assignment when Admin or Staff changes it.
    if ("assignedAgent" in validation.data && validation.data.assignedAgent) {
      const agent = await User.findOne({
        _id: validation.data.assignedAgent,
        role: "agent",
        isActive: true,
      });

      if (!agent) {
        throw new ApiError(
          400,
          "The assigned agent does not exist or is inactive.",
        );
      }
    }

    property.set(validation.data);
    property.updatedBy = req.user.id;

    await property.save();

    await property.populate([
      { path: "assignedAgent", select: "name email phone" },
      { path: "createdBy", select: "name email role" },
      { path: "updatedBy", select: "name email role" },
    ]);

    res.status(200).json({
      success: true,
      message: "Property updated successfully.",
      data: {
        property,
      },
    });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === 11000) {
      next(new ApiError(409, "A property with this slug already exists."));
      return;
    }

    next(error);
  }
};

export const updatePropertyStatus: RequestHandler = async (req, res, next) => {
  try {
    if (!req.user) {
      throw new ApiError(401, "Authentication required.");
    }

    // Only Admin and Staff can change property status.
    if (!["admin", "staff"].includes(req.user.role)) {
      throw new ApiError(
        403,
        "You are not authorized to change property status.",
      );
    }

    const { id } = req.params;

    if (!id || !isValidObjectId(id)) {
      throw new ApiError(400, "Invalid property ID.");
    }

    const validation = updatePropertyStatusSchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" "),
      );
    }

    const property = await Property.findOne({
      _id: id,
      isDeleted: { $ne: true },
    });

    if (!property) {
      throw new ApiError(404, "Property not found.");
    }

    const nextStatus: PropertyStatus = validation.data.status;
    const currentStatus: PropertyStatus = property.status;

    // Prevent invalid status transitions.
    const allowedTransitions = ALLOWED_STATUS_TRANSITIONS[currentStatus];

    if (!allowedTransitions.includes(nextStatus)) {
      throw new ApiError(
        400,
        `Property status cannot be changed from "${currentStatus}" to "${nextStatus}".`,
      );
    }

    // Record the first publication date only.
    if (nextStatus === "published" && !property.publishedAt) {
      property.publishedAt = new Date();
    }

    property.status = nextStatus;
    property.updatedBy = req.user.id;

    await property.save();

    await property.populate([
      { path: "assignedAgent", select: "name email phone" },
      { path: "createdBy", select: "name email role" },
      { path: "updatedBy", select: "name email role" },
    ]);

    res.status(200).json({
      success: true,
      message: `Property status changed from "${currentStatus}" to "${nextStatus}" successfully.`,
      data: {
        property,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProperty: RequestHandler = async (req, res, next) => {
  try {
    if (!req.user) {
      throw new ApiError(401, "Authentication required.");
    }

    // Only Admin can permanently delete properties.
    if (req.user.role !== "admin") {
      throw new ApiError(403, "Only Admin can permanently delete properties.");
    }

    const { id } = req.params;

    if (!id || !isValidObjectId(id)) {
      throw new ApiError(400, "Invalid property ID.");
    }

    // Validate explicit deletion confirmation.
    const validation = deletePropertySchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" "),
      );
    }

    // Find only properties that have not already been deleted.
    const property = await Property.findOne({
      _id: id,
      isDeleted: { $ne: true },
    });

    if (!property) {
      throw new ApiError(404, "Property not found.");
    }

    // Permanent deletion is allowed only for draft or archived properties.
    if (!["draft", "archived"].includes(property.status)) {
      throw new ApiError(
        400,
        "Only draft or archived properties can be permanently deleted. Archive the property first.",
      );
    }

    // Soft delete: preserve the MongoDB document.
    property.isDeleted = true;
    property.deletedAt = new Date();
    property.deletedBy = req.user.id;
    property.updatedBy = req.user.id;

    await property.save();

    res.status(200).json({
      success: true,
      message: "Property deleted successfully.",
      data: {
        propertyId: property._id,
        status: property.status,
        isDeleted: property.isDeleted,
        deletedAt: property.deletedAt,
        deletedBy: property.deletedBy,
      },
    });
  } catch (error) {
    next(error);
  }
};
