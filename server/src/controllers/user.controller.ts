
import type { RequestHandler } from "express";

import { isValidObjectId } from "mongoose";

import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { hashPassword } from "../utils/password.js";

import {
  createUserSchema,
  updateUserSchema,
  updateUserStatusSchema,
} from "../validations/user.validation.js";

export const createUser: RequestHandler = async (req, res, next) => {
  try {
    const validation = createUserSchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" "),
      );
    }

    const { name, email, password, role, phone } = validation.data;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new ApiError(409, "A user with this email already exists.");
    }

    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      phone,
      isActive: true,
    });

    res.status(201).json({
      success: true,
      message: `${role === "staff" ? "Staff" : "Agent"} account created successfully.`,
      data: {
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          isActive: user.isActive,
          createdAt: user.createdAt,
        },
      },
    });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === 11000) {
      next(new ApiError(409, "A user with this email already exists."));
      return;
    }

    next(error);
  }
};

export const getUsers: RequestHandler = async (req, res, next) => {
  try {
    const pageValue = req.query.page;
    const limitValue = req.query.limit;
    const searchValue = req.query.search;
    const roleValue = req.query.role;
    const statusValue = req.query.status;

    const page = pageValue === undefined ? 1 : Number(pageValue);
    const limit = limitValue === undefined ? 10 : Number(limitValue);

    if (
      !Number.isInteger(page) ||
      page < 1 ||
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > 100
    ) {
      throw new ApiError(400, "Invalid pagination parameters.");
    }

    if (
      (pageValue !== undefined && typeof pageValue !== "string") ||
      (limitValue !== undefined && typeof limitValue !== "string") ||
      (searchValue !== undefined && typeof searchValue !== "string") ||
      (roleValue !== undefined && typeof roleValue !== "string") ||
      (statusValue !== undefined && typeof statusValue !== "string")
    ) {
      throw new ApiError(400, "Invalid query parameters.");
    }

    const filter: Record<string, unknown> = {};

    if (typeof searchValue === "string" && searchValue.trim()) {
      const escapedSearch = searchValue
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      const searchRegex = new RegExp(escapedSearch, "i");

      filter.$or = [{ name: searchRegex }, { email: searchRegex }];
    }

    if (typeof roleValue === "string") {
      if (!["staff", "agent"].includes(roleValue)) {
        throw new ApiError(
          400,
          "Invalid user role. Only staff and agent are allowed.",
        );
      }

      filter.role = roleValue;
    } else {
      filter.role = { $in: ["staff", "agent"] };
    }

    if (typeof statusValue === "string") {
      if (!["active", "inactive"].includes(statusValue)) {
        throw new ApiError(400, "Invalid account status.");
      }

      filter.isActive = statusValue === "active";
    }

    const skip = (page - 1) * limit;

    const [users, totalUsers] = await Promise.all([
      User.find(filter)
        .select("-password")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      User.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: "Users retrieved successfully.",
      data: {
        users,
        pagination: {
          currentPage: page,
          limit,
          totalUsers,
          totalPages: Math.ceil(totalUsers / limit),
          hasNextPage: page * limit < totalUsers,
          hasPreviousPage: page > 1,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/users/active-agents
// Admin and Staff can retrieve active Agent options for enquiry assignment.
export const getActiveAgents: RequestHandler = async (_req, res, next) => {
  try {
    const agents = await User.find({
      role: "agent",
      isActive: true,
    })
      .select("_id name email")
      .sort({ name: 1 })
      .lean();

    res.status(200).json({
      success: true,
      message: "Active Agents retrieved successfully.",
      data: {
        agents,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getUserById: RequestHandler = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      throw new ApiError(400, "Invalid user ID.");
    }

    const user = await User.findOne({
      _id: id,
      role: { $in: ["staff", "agent"] },
    }).select("-password");

    if (!user) {
      throw new ApiError(404, "User not found.");
    }

    res.status(200).json({
      success: true,
      message: "User details retrieved successfully.",
      data: {
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          avatar: user.avatar,
          isActive: user.isActive,
          lastLoginAt: user.lastLoginAt,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateUser: RequestHandler = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      throw new ApiError(400, "Invalid user ID.");
    }

    const validation = updateUserSchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" "),
      );
    }

    const user = await User.findOne({
      _id: id,
      role: { $in: ["staff", "agent"] },
    });

    if (!user) {
      throw new ApiError(404, "User not found.");
    }

    const { name, email, phone, avatar } = validation.data;

    if (email && email !== user.email) {
      const existingUser = await User.findOne({
        email,
        _id: { $ne: id },
      });

      if (existingUser) {
        throw new ApiError(409, "A user with this email already exists.");
      }
    }

    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (phone !== undefined) user.phone = phone ?? undefined;
    if (avatar !== undefined) user.avatar = avatar ?? undefined;

    await user.save();

    res.status(200).json({
      success: true,
      message: "User updated successfully.",
      data: {
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          avatar: user.avatar,
          isActive: user.isActive,
          updatedAt: user.updatedAt,
        },
      },
    });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === 11000) {
      next(new ApiError(409, "A user with this email already exists."));
      return;
    }

    next(error);
  }
};

export const updateUserStatus: RequestHandler = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      throw new ApiError(400, "Invalid user ID.");
    }

    const validation = updateUserStatusSchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" "),
      );
    }

    const user = await User.findOne({
      _id: id,
      role: { $in: ["staff", "agent"] },
    });

    if (!user) {
      throw new ApiError(404, "User not found.");
    }

    user.isActive = validation.data.isActive;

    await user.save();

    res.status(200).json({
      success: true,
      message: `User account ${user.isActive ? "activated" : "deactivated"} successfully.`,
      data: {
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          isActive: user.isActive,
          updatedAt: user.updatedAt,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};
