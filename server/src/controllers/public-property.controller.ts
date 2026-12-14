import type { RequestHandler } from "express";

import Property from "../models/Property.js";
import ApiError from "../utils/ApiError.js";

import { publicPropertyQuerySchema } from "../validations/public-property.validation.js";
import { publicPropertySlugSchema } from "../validations/public-property-details.validation.js";

export const getPublicProperties: RequestHandler = async (req, res, next) => {
  try {
    const validation = publicPropertyQuerySchema.safeParse(req.query);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" "),
      );
    }

    const {
      search,
      purpose,
      category,
      propertyType,
      city,
      locality,
      minPrice,
      maxPrice,
      bedrooms,
      isFeatured,
      page,
      limit,
      sortBy,
      sortOrder,
    } = validation.data;

    const filter: Record<string, unknown> = {
      status: "published",
      isDeleted: { $ne: true },
    };

    if (purpose) filter.purpose = purpose;
    if (category) filter.category = category;
    if (propertyType) filter.propertyType = propertyType;

    if (city) {
      filter["location.city"] = {
        $regex: `^${escapeRegex(city)}$`,
        $options: "i",
      };
    }

    if (locality) {
      filter["location.locality"] = {
        $regex: escapeRegex(locality),
        $options: "i",
      };
    }

    if (bedrooms !== undefined) {
      filter.bedrooms = bedrooms;
    }

    if (isFeatured !== undefined) {
      filter.isFeatured = isFeatured;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      const priceFilter: Record<string, number> = {};

      if (minPrice !== undefined) {
        priceFilter.$gte = minPrice;
      }

      if (maxPrice !== undefined) {
        priceFilter.$lte = maxPrice;
      }

      filter["price.amount"] = priceFilter;
    }

    if (search) {
      const searchRegex = {
        $regex: escapeRegex(search),
        $options: "i",
      };

      filter.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { "location.locality": searchRegex },
        { "location.city": searchRegex },
      ];
    }

    const skip = (page - 1) * limit;

    // Sort by the numeric price amount instead of the embedded price object.
    const sortField = sortBy === "price" ? "price.amount" : "createdAt";

    const sort: Record<string, 1 | -1> = {
      [sortField]: sortOrder === "asc" ? 1 : -1,
    };

    const [properties, total] = await Promise.all([
      Property.find(filter)
        .select(
          [
            "title",
            "slug",
            "description",
            "purpose",
            "category",
            "propertyType",
            "price",
            "location",
            "area",
            "bedrooms",
            "bathrooms",
            "balconies",
            "furnishing",
            "facing",
            "parkingSpaces",
            "amenities",
            "images",
            "isFeatured",
            "publishedAt",
            "createdAt",
          ].join(" "),
        )
        .sort(sort)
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
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
          hasNextPage: page * limit < total,
          hasPreviousPage: page > 1,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get one published property using its SEO-friendly slug.
export const getPublicPropertyBySlug: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const validation = publicPropertySlugSchema.safeParse({
      slug: req.params.slug,
    });

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" "),
      );
    }

    const { slug } = validation.data;

    const property = await Property.findOne({
      slug,
      status: "published",
      isDeleted: { $ne: true },
    })
      .select(
        [
          "title",
          "slug",
          "description",
          "purpose",
          "category",
          "propertyType",
          "price",
          "location",
          "area",
          "bedrooms",
          "bathrooms",
          "balconies",
          "furnishing",
          "facing",
          "floorNumber",
          "totalFloors",
          "parkingSpaces",
          "amenities",
          "images",
          "isFeatured",
          "publishedAt",
          "createdAt",
        ].join(" "),
      )
      .lean();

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

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
