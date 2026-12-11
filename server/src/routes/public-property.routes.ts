
import { Router } from "express";

import {
  getPublicProperties,
  getPublicPropertyBySlug,
} from "../controllers/public-property.controller.js";

const router = Router();

// Public property listing.
router.get("/", getPublicProperties);

// Public property details using SEO-friendly slug.
router.get("/:slug", getPublicPropertyBySlug);

export default router;
