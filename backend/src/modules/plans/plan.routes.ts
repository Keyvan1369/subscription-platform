import { Router } from "express";

import {
  registerPlan,
  listActivePlans,
  listAllPlans,
  showPlan,
  disablePlan,
  editPlan
} from "./plan.controller.js";

import { authenticateToken } from "../../middleware/auth.middleware.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";

const router = Router();

// Public routes
router.get("/", listActivePlans);

// Admin routes
router.get(
  "/admin",
  authenticateToken,
  authorizeRoles("ADMIN"),
  listAllPlans
);

router.post(
  "/",
  authenticateToken,
  authorizeRoles("ADMIN"),
  registerPlan
);

router.patch(
  "/:id/deactivate",
  authenticateToken,
  authorizeRoles("ADMIN"),
  disablePlan
);
router.patch(
  "/:id",
  authenticateToken,
  authorizeRoles("ADMIN"),
  editPlan
);

// Public plan details
router.get("/:id", showPlan);

export default router;