import { Router } from "express";

import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  updateUserStatus,
} from "../controllers/user.controller.js";

import authenticate from "../middleware/auth.js";
import authorize from "../middleware/authorize.js";

const router = Router();

// All user management routes require authentication
router.use(authenticate);

// GET /api/users
// Only Admin can view Staff and Agent accounts
router.get("/", authorize("admin"), getUsers);

// POST /api/users
// Only Admin can create Staff and Agent accounts
router.post("/", authorize("admin"), createUser);

// GET /api/users/:id
// Only Admin can view individual Staff and Agent accounts
router.get("/:id", authorize("admin"), getUserById);

// PATCH /api/users/:id
// Only Admin can update Staff and Agent profiles
router.patch("/:id", authorize("admin"), updateUser);

// PATCH /api/users/:id/status
// Only Admin can activate or deactivate Staff and Agent accounts
router.patch("/:id/status", authorize("admin"), updateUserStatus);

export default router;
