import type { RequestHandler } from "express";
import mongoose from "mongoose";

import Enquiry from "../models/Enquiry.js";
import User from "../models/User.js";

import ApiError from "../utils/ApiError.js";

import { createPublicEnquiry } from "../services/enquiry.service.js";
import { ENQUIRY_STATUS_TRANSITIONS } from "../types/enquiry.types.js";

import {
  createEnquirySchema,
  updateEnquirySchema,
  assignEnquirySchema,
  enquiryQuerySchema,
} from "../validations/enquiry.validation.js";
import {
  sendEnquiryNotification,
  sendEnquiryConfirmation,
} from "../services/enquiry-email.service.js";

// Public enquiry submission.
export const createPublicEnquiryController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const validation = createEnquirySchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" "),
      );
    }

    const { enquiry, propertyTitle } = await createPublicEnquiry(
      validation.data,
    );

    // Internal notification to the Gazelle team.
    try {
      await sendEnquiryNotification({
        enquiryId: enquiry._id.toString(),
        propertyTitle,
        customerName: enquiry.customerName,
        email: enquiry.email,
        phone: enquiry.phone,
        message: enquiry.message,
        purpose: enquiry.purpose,
      });
    } catch (emailError) {
      console.error(
        "Failed to send property enquiry notification:",
        emailError,
      );
    }

    // Confirmation email to the customer.
    try {
      await sendEnquiryConfirmation({
        enquiryId: enquiry._id.toString(),
        propertyTitle,
        customerName: enquiry.customerName,
        email: enquiry.email,
      });
    } catch (emailError) {
      console.error(
        "Failed to send customer enquiry confirmation:",
        emailError,
      );
    }

    res.status(201).json({
      success: true,
      message: "Your property enquiry has been submitted successfully.",
      data: {
        enquiry: {
          _id: enquiry._id,
          property: enquiry.property,
          customerName: enquiry.customerName,
          email: enquiry.email,
          phone: enquiry.phone,
          message: enquiry.message,
          purpose: enquiry.purpose,
          status: enquiry.status,
          createdAt: enquiry.createdAt,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get enquiries with role-based filtering.
export const getEnquiries: RequestHandler = async (req, res, next) => {
  try {
    const validation = enquiryQuerySchema.safeParse(req.query);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" "),
      );
    }

    const {
      search,
      status,
      purpose,
      property,
      assignedAgent,
      page,
      limit,
      sortBy,
      sortOrder,
    } = validation.data;

    const filter: Record<string, unknown> = {};

    if (req.user?.role === "agent") {
      filter.assignedAgent = req.user.id;
    } else if (assignedAgent) {
      filter.assignedAgent = assignedAgent;
    }

    if (status) filter.status = status;
    if (purpose) filter.purpose = purpose;
    if (property) filter.property = property;

    if (search) {
      const searchRegex = {
        $regex: escapeRegex(search),
        $options: "i",
      };

      filter.$or = [
        { customerName: searchRegex },
        { email: searchRegex },
        { phone: searchRegex },
        { message: searchRegex },
      ];
    }

    const skip = (page - 1) * limit;

    const sort: Record<string, 1 | -1> = {
      [sortBy]: sortOrder === "asc" ? 1 : -1,
    };

    const [enquiries, total] = await Promise.all([
      Enquiry.find(filter)
        .populate("property", "title slug purpose location")
        .populate("assignedAgent", "name email")
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),

      Enquiry.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: "Enquiries retrieved successfully.",
      data: {
        enquiries,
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

// Get one enquiry with Agent ownership protection.
export const getEnquiryById: RequestHandler = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      throw new ApiError(400, "Invalid enquiry ID.");
    }

    const enquiry = await Enquiry.findById(id)
      .populate("property", "title slug purpose location")
      .populate("assignedAgent", "name email");

    if (!enquiry) {
      throw new ApiError(404, "Enquiry not found.");
    }

    if (req.user?.role === "agent") {
      const assignedAgentId = enquiry.assignedAgent
        ? String(
            typeof enquiry.assignedAgent === "object" &&
              "_id" in enquiry.assignedAgent
              ? enquiry.assignedAgent._id
              : enquiry.assignedAgent,
          )
        : "";

      if (assignedAgentId !== req.user.id) {
        throw new ApiError(
          403,
          "You do not have permission to access this enquiry.",
        );
      }
    }

    res.status(200).json({
      success: true,
      message: "Enquiry retrieved successfully.",
      data: {
        enquiry,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Update enquiry status and internal notes.
export const updateEnquiry: RequestHandler = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      throw new ApiError(400, "Invalid enquiry ID.");
    }

    const validation = updateEnquirySchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" "),
      );
    }

    const enquiry = await Enquiry.findById(id);

    if (!enquiry) {
      throw new ApiError(404, "Enquiry not found.");
    }

    if (
      req.user?.role === "agent" &&
      enquiry.assignedAgent?.toString() !== req.user.id
    ) {
      throw new ApiError(403, "You can only update enquiries assigned to you.");
    }

    if (validation.data.status !== undefined) {
      const currentStatus = enquiry.status;
      const nextStatus = validation.data.status;

      if (currentStatus !== nextStatus) {
        const allowedTransitions = ENQUIRY_STATUS_TRANSITIONS[currentStatus];

        if (!allowedTransitions.includes(nextStatus)) {
          throw new ApiError(
            400,
            `Cannot change enquiry status from '${currentStatus}' to '${nextStatus}'.`,
          );
        }

        enquiry.status = nextStatus;
      }
    }

    if (validation.data.internalNotes !== undefined) {
      enquiry.internalNotes = validation.data.internalNotes;
    }

    await enquiry.save();

    await enquiry.populate([
      {
        path: "property",
        select: "title slug purpose location",
      },
      {
        path: "assignedAgent",
        select: "name email",
      },
    ]);

    res.status(200).json({
      success: true,
      message: "Enquiry updated successfully.",
      data: {
        enquiry,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Assign, reassign, or unassign an enquiry.
export const assignEnquiry: RequestHandler = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      throw new ApiError(400, "Invalid enquiry ID.");
    }

    const validation = assignEnquirySchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" "),
      );
    }

    const enquiry = await Enquiry.findById(id);

    if (!enquiry) {
      throw new ApiError(404, "Enquiry not found.");
    }

    const { assignedAgent } = validation.data;

    if (assignedAgent === null) {
      enquiry.assignedAgent = null;
    } else {
      const agent = await User.findOne({
        _id: assignedAgent,
        role: "agent",
        isActive: true,
      }).select("_id");

      if (!agent) {
        throw new ApiError(
          400,
          "The selected Agent does not exist or is inactive.",
        );
      }

      enquiry.assignedAgent = agent._id;
    }

    await enquiry.save();

    await enquiry.populate([
      {
        path: "property",
        select: "title slug purpose location",
      },
      {
        path: "assignedAgent",
        select: "name email",
      },
    ]);

    res.status(200).json({
      success: true,
      message:
        assignedAgent === null
          ? "Enquiry unassigned successfully."
          : "Enquiry assigned successfully.",
      data: {
        enquiry,
      },
    });
  } catch (error) {
    next(error);
  }
};

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
