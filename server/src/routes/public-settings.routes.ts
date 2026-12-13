
import { Router } from "express";

import {
  getPublicSettings,
} from "../controllers/public-settings.controller.js";

const router = Router();

router.get("/", getPublicSettings);

export default router;
