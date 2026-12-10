
import type { RequestHandler } from "express";

import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { comparePassword } from "../utils/password.js";
import { generateToken } from "../utils/jwt.js";
import { loginSchema } from "../validations/auth.validation.js";

export const login: RequestHandler = async (req, res, next) => {
  try {
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues.map((issue) => issue.message).join(" ")
      );
    }

    const { email, password } = validation.data;

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      throw new ApiError(401, "Invalid email or password.");
    }

    if (!user.isActive) {
      throw new ApiError(403, "Your account has been deactivated.");
    }

    const isPasswordValid = await comparePassword(
      password,
      user.password
    );

    if (!isPasswordValid) {
      throw new ApiError(401, "Invalid email or password.");
    }

    user.lastLoginAt = new Date();
    await user.save();

    const authenticatedUser = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    };

    const token = generateToken(authenticatedUser);

    res.status(200).json({
      success: true,
      message: "Login successful.",
      data: {
        token,
        user: authenticatedUser,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getMe: RequestHandler = async (req, res, next) => {
  try {
    if (!req.user) {
      throw new ApiError(401, "Authentication required.");
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      throw new ApiError(404, "User account not found.");
    }

    if (!user.isActive) {
      throw new ApiError(403, "Your account has been deactivated.");
    }

    res.status(200).json({
      success: true,
      message: "User profile retrieved successfully.",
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
        },
      },
    });
  } catch (error) {
    next(error);
  }
};



export const logout: RequestHandler = (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Logout successful. Please discard your authentication token.",
  });
};
