import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

import { JWT_SECRET } from "../config/jwt.js";

export type UserRole = "USER" | "ADMIN";

interface AuthPayload {
  userId: string;
  role: UserRole;
}

export interface AuthenticatedRequest extends Request {
  user?: AuthPayload;
}

export function authenticateToken(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  // 1. Read Authorization header
  const authHeader = req.headers.authorization;

  // 2. Check if token exists
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      status: "error",
      message: "Authentication token is required",
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      status: "error",
      message: "Invalid authentication token",
    });
  }

  try {
    // 3. Verify token signature and expiration
    const decoded = jwt.verify(token, JWT_SECRET, {
      issuer: "subscription-platform",
      audience: "subscription-platform-api",
    });

    // 4. Validate payload structure
    if (
      typeof decoded === "string" ||
      typeof decoded.userId !== "string" ||
      (decoded.role !== "USER" && decoded.role !== "ADMIN")
    ) {
      return res.status(401).json({
        status: "error",
        message: "Invalid authentication token",
      });
    }

    // 5. Attach authenticated user to request
    req.user = {
      userId: decoded.userId,
      role: decoded.role,
    };

    // 6. Continue to the next middleware or controller
    next();
  } catch {
    return res.status(401).json({
      status: "error",
      message: "Invalid or expired authentication token",
    });
  }
}