import { Router } from "express";
import { login,getCurrentUser } from "./auth.controller.js";
import { authenticateToken } from "../../middleware/auth.middleware.js";

const router = Router();

router.post("/login", login);
router.get("/me", authenticateToken, getCurrentUser);

export default router;