
import { Router } from "express";

import {
  login,
  getMe,
  logout,
} from "../controllers/auth.controller.js";

import authenticate from "../middleware/auth.js";

const router = Router();

// POST /api/auth/login
router.post("/login", login);

// GET /api/auth/me
router.get("/me", authenticate, getMe);

// POST /api/auth/logout
router.post("/logout", authenticate, logout);

export default router;
