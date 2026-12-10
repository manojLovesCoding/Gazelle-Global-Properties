
import type { Request, Response, NextFunction } from "express";

import ApiError from "../utils/ApiError.js";
import type { UserRole } from "../types/auth.types.js";

const authorize = (...allowedRoles: UserRole[]) => {
  return (
    req: Request,
    _res: Response,
    next: NextFunction
  ): void => {
    if (!req.user) {
      next(new ApiError(401, "Authentication required."));
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      next(
        new ApiError(
          403,
          "You do not have permission to access this resource."
        )
      );
      return;
    }

    next();
  };
};

export default authorize;
