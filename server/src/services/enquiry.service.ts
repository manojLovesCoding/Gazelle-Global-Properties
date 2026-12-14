
import mongoose from "mongoose";

import Enquiry from "../models/Enquiry.js";
import Property from "../models/Property.js";
import ApiError from "../utils/ApiError.js";

interface CreateEnquiryInput {
  property?: string | null;
  customerName: string;
  email: string;
  phone: string;
  message: string;
  purpose: "sale" | "rent" | "lease" | "general";
}

export const createPublicEnquiry = async (input: CreateEnquiryInput) => {
  const normalizedEmail = input.email.toLowerCase().trim();

  if (input.purpose === "general") {
    const enquiry = await Enquiry.create({
      ...input,
      property: null,
      email: normalizedEmail,
      status: "new",
    });

    return {
      enquiry,
      propertyTitle: null,
    };
  }

  if (!input.property || !mongoose.isValidObjectId(input.property)) {
    throw new ApiError(400, "Invalid property ID.");
  }

  const property = await Property.findOne({
    _id: input.property,
    status: "published",
    isDeleted: { $ne: true },
  }).select("_id purpose title");

  if (!property) {
    throw new ApiError(404, "The requested property is unavailable.");
  }

  if (property.purpose !== input.purpose) {
    throw new ApiError(
      400,
      "Enquiry purpose does not match the property's purpose.",
    );
  }

  const enquiry = await Enquiry.create({
    ...input,
    property: property._id,
    email: normalizedEmail,
    status: "new",
  });

  return {
    enquiry,
    propertyTitle: property.title,
  };
};
