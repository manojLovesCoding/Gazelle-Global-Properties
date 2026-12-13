
import { Router } from "express";

import {
  getSettings,
  updateSettings,
} from "../controllers/settings.controller.js";

import authenticate from "../middleware/auth.js";
import authorize from "../middleware/authorize.js";

const router = Router();

router.use(authenticate);
router.use(authorize("admin"));

router.get("/", getSettings);
router.patch("/", updateSettings);

export default router;
