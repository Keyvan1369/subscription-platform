import type { Response } from "express";

import type {
  AuthenticatedRequest,
} from "../../middleware/auth.middleware.js";

import {
  createSubscription,
  getUserSubscriptions,
  getAllSubscriptions,
} from "./subscription.service.js";

import {
  createSubscriptionSchema,
} from "./subscription.validation.js";

import { AppError } from "../../utils/app-error.js";

// POST /api/subscriptions
export async function registerSubscription(
  req: AuthenticatedRequest,
  res: Response
) {
  try {
    const validation =
      createSubscriptionSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        status: "error",
        message: "Invalid subscription data",
        errors: validation.error.issues,
      });
    }

    const subscription = await createSubscription(
      req.user!.userId,
      validation.data
    );

    return res.status(201).json({
      status: "success",
      message: "Subscription created successfully",
      data: subscription,
    });
  } catch (error) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        status: "error",
        message: error.message,
      });
    }

    console.error("Create subscription error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}

// GET /api/subscriptions/me
export async function listMySubscriptions(
  req: AuthenticatedRequest,
  res: Response
) {
  try {
    const subscriptions = await getUserSubscriptions(
      req.user!.userId
    );

    return res.status(200).json({
      status: "success",
      data: subscriptions,
    });
  } catch (error) {
    console.error("Get user subscriptions error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}

// GET /api/subscriptions/admin
export async function listAllSubscriptions(
  req: AuthenticatedRequest,
  res: Response
) {
  try {
    const subscriptions = await getAllSubscriptions();

    return res.status(200).json({
      status: "success",
      data: subscriptions,
    });
  } catch (error) {
    console.error("Get all subscriptions error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}