
import type { Request, Response, NextFunction } from "express";

import ApiError from "../utils/ApiError.js";
import { verifyToken } from "../utils/jwt.js";

const authenticate = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith("Bearer ")) {
      throw new ApiError(401, "Authentication required.");
    }

    const token = authorization.split(" ")[1];

    if (!token) {
      throw new ApiError(401, "Authentication token is missing.");
    }

    const user = verifyToken(token);

    if (!user.isActive) {
      throw new ApiError(403, "Your account has been deactivated.");
    }

    req.user = user;

    next();
  } catch (error) {
    if (error instanceof ApiError) {
      next(error);
      return;
    }

    next(new ApiError(401, "Invalid or expired authentication token."));
  }
};

export default authenticate;
