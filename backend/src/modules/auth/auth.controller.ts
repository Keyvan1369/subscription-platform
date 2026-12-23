import type { Request, Response } from "express";
import { z } from "zod";
import { loginUser } from "./auth.service.js";
import type { AuthenticatedRequest } from "../../middleware/auth.middleware.js";
import { prisma } from "../../config/database.js";

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
}).strict();

export async function login(req: Request, res: Response) {
  try {
    // Validate request body
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        status: "error",
        message: "Invalid email or password format",
      });
    }

    // Authenticate user
    const result = await loginUser(validation.data);

    if (!result) {
      return res.status(401).json({
        status: "error",
        message: "Invalid email or password",
      });
    }

    return res.status(200).json({
      status: "success",
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}
export async function getCurrentUser(
  req: AuthenticatedRequest,
  res: Response
) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: req.user!.userId,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "User not found",
      });
    }

    return res.status(200).json({
      status: "success",
      data: user,
    });
  } catch (error) {
    console.error("Get current user error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}
export function getAdminDashboard(
  req: AuthenticatedRequest,
  res: Response
) {
  return res.status(200).json({
    status: "success",
    message: "Welcome to the Admin Dashboard",
    data: {
      userId: req.user!.userId,
      role: req.user!.role,
    },
  });
}