
import { Router } from "express";

import { getDashboardStats } from "../controllers/dashboard.controller.js";

import authenticate from "../middleware/auth.js";
import authorize from "../middleware/authorize.js";

const router = Router();

router.use(authenticate);

router.get(
  "/stats",
  authorize("admin", "staff", "agent"),
  getDashboardStats,
);

export default router;
