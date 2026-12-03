
import { Router } from "express";
import {
  registerUser,
  listUsers,
  showUser,
} from "./user.controller.js";

const router = Router();

router.post("/", registerUser);
router.get("/", listUsers);
router.get("/:id", showUser);

export default router;
