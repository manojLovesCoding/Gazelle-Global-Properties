import { Router } from "express";

import {
  createProperty,
  deleteProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  updatePropertyStatus,
} from "../controllers/property.controller.js";

import authenticate from "../middleware/auth.js";
import authorize from "../middleware/authorize.js";

const router = Router();

router.use(authenticate);

router.get("/", authorize("admin", "staff", "agent"), getProperties);

router.get("/:id", authorize("admin", "staff", "agent"), getPropertyById);

router.post("/", authorize("admin", "staff"), createProperty);

router.patch("/:id/status", authorize("admin", "staff"), updatePropertyStatus);

router.patch("/:id", authorize("admin", "staff", "agent"), updateProperty);

router.delete("/:id", authorize("admin"), deleteProperty);

export default router;
