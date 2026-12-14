import type { Request, Response, NextFunction } from "express";

import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import { verifyToken } from "../utils/jwt.js";

const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    next(new ApiError(401, "Authentication required."));
    return;
  }

  const token = authorization.slice(7).trim();

  if (!token) {
    next(new ApiError(401, "Authentication token is missing."));
    return;
  }

  let tokenUser;

  try {
    tokenUser = verifyToken(token);
  } catch {
    next(new ApiError(401, "Invalid or expired authentication token."));
    return;
  }

  try {
    const user = await User.findById(tokenUser.id).select(
      "name email role isActive",
    );

    if (!user) {
      throw new ApiError(401, "User account no longer exists.");
    }

    if (!user.isActive) {
      throw new ApiError(403, "Your account has been deactivated.");
    }

    req.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    };

    next();
  } catch (error) {
    next(error);
  }
};

export default authenticate;
