import { Router } from "express";

import {
  registerUser,
  listUsers,
  showUser,
} from "./user.controller.js";

import { authenticateToken } from "../../middleware/auth.middleware.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";

const router = Router();

router.post("/", registerUser);

router.get(
  "/",
  authenticateToken,
  authorizeRoles("ADMIN"),
  listUsers
);

router.get(
  "/:id",
  authenticateToken,
  authorizeRoles("ADMIN"),
  showUser
);

export default router;