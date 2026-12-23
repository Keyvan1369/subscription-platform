import { Router } from "express";
import { login,getCurrentUser, getAdminDashboard } from "./auth.controller.js";
import { authenticateToken } from "../../middleware/auth.middleware.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";

const router = Router();

router.post("/login", login);
router.get("/me", authenticateToken, getCurrentUser);
router.get(
  "/admin",
  authenticateToken,
  authorizeRoles("ADMIN"),
  getAdminDashboard
);

export default router;