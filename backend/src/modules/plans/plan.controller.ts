import type { Request, Response } from "express";
import { Prisma } from "../../generated/prisma/client.js";

import {
  createPlan,
  getActivePlans,
  getAllPlans,
  getPlanById,
  deactivatePlan,
  updatePlan
} from "./plan.service.js";

import { createPlanSchema, updatePlanSchema } from "./plan.validation.js";

// POST /api/plans
export async function registerPlan(req: Request, res: Response) {
  try {
    const validation = createPlanSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        status: "error",
        message: "Invalid plan data",
        errors: validation.error.issues,
      });
    }

    const plan = await createPlan(validation.data);

    return res.status(201).json({
      status: "success",
      message: "Plan created successfully",
      data: plan,
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return res.status(409).json({
        status: "error",
        message: "A plan with this name already exists",
      });
    }

    console.error("Create plan error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}

// GET /api/plans
export async function listActivePlans(req: Request, res: Response) {
  try {
    const plans = await getActivePlans();

    return res.status(200).json({
      status: "success",
      data: plans,
    });
  } catch (error) {
    console.error("Get active plans error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}

// GET /api/plans/admin
export async function listAllPlans(req: Request, res: Response) {
  try {
    const plans = await getAllPlans();

    return res.status(200).json({
      status: "success",
      data: plans,
    });
  } catch (error) {
    console.error("Get all plans error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}

// GET /api/plans/:id
export async function showPlan(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    const plan = await getPlanById(id);

    if (!plan || !plan.isActive) {
      return res.status(404).json({
        status: "error",
        message: "Plan not found",
      });
    }

    return res.status(200).json({
      status: "success",
      data: plan,
    });
  } catch (error) {
    console.error("Get plan error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}

// PATCH /api/plans/:id/deactivate
export async function disablePlan(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    const plan = await deactivatePlan(id);

    return res.status(200).json({
      status: "success",
      message: "Plan deactivated successfully",
      data: plan,
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      return res.status(404).json({
        status: "error",
        message: "Plan not found",
      });
    }

    console.error("Deactivate plan error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}
// PATCH /api/plans/:id
export async function editPlan(
  req: Request,
  res: Response
) {
  try {
    const id = String(req.params.id);

    const validation = updatePlanSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        status: "error",
        message: "Invalid plan data",
        errors: validation.error.issues,
      });
    }

    const plan = await updatePlan(id, validation.data);

    return res.status(200).json({
      status: "success",
      message: "Plan updated successfully",
      data: plan,
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError
    ) {
      if (error.code === "P2025") {
        return res.status(404).json({
          status: "error",
          message: "Plan not found",
        });
      }

      if (error.code === "P2002") {
        return res.status(409).json({
          status: "error",
          message: "A plan with this name already exists",
        });
      }
    }

    console.error("Update plan error:", error);

    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
}