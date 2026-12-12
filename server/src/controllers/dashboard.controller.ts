
import type { RequestHandler } from "express";

import Property from "../models/Property.js";
import Enquiry from "../models/Enquiry.js";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";

export const getDashboardStats: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    if (!req.user) {
      throw new ApiError(401, "Authentication required.");
    }

    const isAgent = req.user.role === "agent";
    const isAdmin = req.user.role === "admin";

    // Exclude soft-deleted properties.
    const propertyFilter: Record<string, unknown> = {
      isDeleted: { $ne: true },
    };

    // Agents can only see their assigned properties.
    if (isAgent) {
      propertyFilter.assignedAgent = req.user.id;
    }

    // Agents can only see their assigned enquiries.
    const enquiryFilter: Record<string, unknown> = {};

    if (isAgent) {
      enquiryFilter.assignedAgent = req.user.id;
    }

    const [
      totalProperties,
      activeListings,
      totalEnquiries,
      teamMembers,
    ] = await Promise.all([
      Property.countDocuments(propertyFilter),

      Property.countDocuments({
        ...propertyFilter,
        status: "published",
      }),

      Enquiry.countDocuments(enquiryFilter),

      isAdmin
        ? User.countDocuments({
            role: { $in: ["staff", "agent"] },
          })
        : Promise.resolve(0),
    ]);

    res.status(200).json({
      success: true,
      message: "Dashboard statistics retrieved successfully.",
      data: {
        totalProperties,
        activeListings,
        totalEnquiries,
        teamMembers,
      },
    });
  } catch (error) {
    next(error);
  }
};
