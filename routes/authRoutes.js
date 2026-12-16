import express from "express";

import {
  registerUser,
  registerPatient,
  loginUser,
  getProfile,
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

// Create Express router.
const router = express.Router();

/**
 * Register a staff user.
 * POST /api/auth/register
 */
router.post("/register", registerUser);

/**
 * Register a patient account.
 * POST /api/auth/register/patient
 */
router.post("/register/patient", registerPatient);

/**
 * Login user.
 * POST /api/auth/login
 */
router.post("/login", loginUser);

/**
 * Get authenticated user profile.
 * GET /api/auth/profile
 */
router.get("/profile", protect, getProfile);

export default router;
