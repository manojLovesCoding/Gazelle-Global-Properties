
import jwt, { type SignOptions } from "jsonwebtoken";

import type { AuthenticatedUser } from "../types/auth.types.js";

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      "JWT_SECRET must be configured with at least 32 characters."
    );
  }

  return secret;
};

const getJwtExpiresIn = (): SignOptions["expiresIn"] => {
  return (process.env.JWT_EXPIRES_IN || "1d") as SignOptions["expiresIn"];
};

export const generateToken = (
  user: AuthenticatedUser
): string => {
  return jwt.sign(
    {
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    },
    getJwtSecret(),
    {
      subject: user.id,
      expiresIn: getJwtExpiresIn(),
    }
  );
};

export const verifyToken = (token: string): AuthenticatedUser => {
  const decoded = jwt.verify(token, getJwtSecret());

  if (
    typeof decoded === "string" ||
    typeof decoded.sub !== "string" ||
    typeof decoded.name !== "string" ||
    typeof decoded.email !== "string" ||
    typeof decoded.role !== "string" ||
    !["admin", "staff", "agent"].includes(decoded.role) ||
    typeof decoded.isActive !== "boolean"
  ) {
    throw new Error("Invalid authentication token.");
  }

  return {
    id: decoded.sub,
    name: decoded.name,
    email: decoded.email,
    role: decoded.role as AuthenticatedUser["role"],
    isActive: decoded.isActive,
  };
};
