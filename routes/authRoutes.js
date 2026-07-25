import express from "express";

import {
  registerUser,
  loginUser,
  getProfile,
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

// Create Express router.
const router = express.Router();

/**
 * Register a new user.
 *
 * POST /api/auth/register
 */
router.post("/register", registerUser);

/**
 * Login user.
 *
 * POST /api/auth/login
 */
router.post("/login", loginUser);

/**
 * Get authenticated user profile.
 *
 * GET /api/auth/profile
 *
 * This route is protected with JWT authentication.
 */
router.get("/profile", protect, getProfile);

export default router;
