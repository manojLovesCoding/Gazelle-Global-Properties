import { Router } from "express";

import {
  createPublicEnquiryController,
  getEnquiries,
  getEnquiryById,
  updateEnquiry,
  assignEnquiry,
} from "../controllers/enquiry.controller.js";

import authenticate from "../middleware/auth.js";
import authorize from "../middleware/authorize.js";

import { enquiryRateLimit } from "../middleware/enquiry-rate-limit.middleware.js";

const router = Router();

// Public enquiry submission.
router.post("/", enquiryRateLimit, createPublicEnquiryController);

// Internal enquiry management.
router.use(authenticate);

router.get("/", authorize("admin", "staff", "agent"), getEnquiries);

router.get("/:id", authorize("admin", "staff", "agent"), getEnquiryById);

router.patch("/:id", authorize("admin", "staff", "agent"), updateEnquiry);

router.patch("/:id/assign", authorize("admin", "staff"), assignEnquiry);

export default router;
