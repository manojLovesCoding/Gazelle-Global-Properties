import { Router } from "express";

import {
  createProperty,
  deleteProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  updatePropertyStatus,
} from "../controllers/property.controller.js";

import {
  uploadPropertyImages,
  setPrimaryPropertyImage,
  reorderPropertyImages,
  deletePropertyImageById,
} from "../controllers/property-image.controller.js";

import authenticate from "../middleware/auth.js";
import authorize from "../middleware/authorize.js";

import { uploadPropertyImages as uploadImagesMiddleware } from "../middleware/upload.middleware.js";

const router = Router();

router.use(authenticate);

router.get("/", authorize("admin", "staff", "agent"), getProperties);

router.get("/:id", authorize("admin", "staff", "agent"), getPropertyById);

router.post("/", authorize("admin", "staff"), createProperty);

// Property image management.
router.post(
  "/:id/images",
  authorize("admin", "staff", "agent"),
  uploadImagesMiddleware,
  uploadPropertyImages,
);

router.patch(
  "/:id/images/primary",
  authorize("admin", "staff", "agent"),
  setPrimaryPropertyImage,
);

router.patch(
  "/:id/images/reorder",
  authorize("admin", "staff", "agent"),
  reorderPropertyImages,
);

router.patch("/:id/status", authorize("admin", "staff"), updatePropertyStatus);

router.patch("/:id", authorize("admin", "staff", "agent"), updateProperty);

router.delete("/:id", authorize("admin"), deleteProperty);

router.delete(
  "/:id/images",
  authorize("admin", "staff", "agent"),
  deletePropertyImageById,
);

export default router;
