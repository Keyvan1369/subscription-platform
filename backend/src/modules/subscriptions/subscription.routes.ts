import { Router } from "express";

import {
  registerSubscription,
  listMySubscriptions,
  listAllSubscriptions,
} from "./subscription.controller.js";

import {
  authenticateToken,
} from "../../middleware/auth.middleware.js";

import {
  authorizeRoles,
} from "../../middleware/role.middleware.js";

const router = Router();

// All subscription routes require authentication
router.use(authenticateToken);

// User routes
router.post("/", registerSubscription);

router.get("/me", listMySubscriptions);

// Admin routes
router.get(
  "/admin",
  authorizeRoles("ADMIN"),
  listAllSubscriptions
);

export default router;