import type { Request, Response } from "express";
import { z } from "zod";
import {
  createUser as createUserService,
  getUsers,
  getUserById,
} from "./user.service.js";
import { Prisma } from "../../generated/prisma/client.js";

const createUserSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
}).strict();

export async function registerUser(req: Request, res: Response) {
  try {
    const validation = createUserSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        status: "error",
        message: "Invalid input data",
        errors: validation.error.issues,
      });
    }

    const user = await createUserService(validation.data);

    return res.status(201).json({
      status: "success",
      message: "User created successfully",
      data: user,
    });
  }    catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return res.status(409).json({
        status: "error",
        message: "An account with this email already exists",
      });
    }

    console.error("Register user error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
   
}

export async function listUsers(req: Request, res: Response) {
  try {
    const users = await getUsers();

    return res.status(200).json({
      status: "success",
      data: users,
    });
  } catch (error) {
    console.error("Get users error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}

export async function showUser(req: Request, res: Response) {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (!id) {
      return res.status(400).json({
        status: "error",
        message: "Invalid user id",
      });
    }

    const user = await getUserById(id);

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
    console.error("Get user error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}