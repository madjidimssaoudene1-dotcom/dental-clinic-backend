import express from "express";

import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  changeUserRole,
  resetUserPassword,
  deleteUser,
} from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/**
 * All user-management routes require:
 * 1. A valid JWT
 * 2. An admin role
 */
router.use(protect);
router.use(authorizeRoles("admin"));

/**
 * Get all users.
 *
 * GET /api/users
 */
router.get("/", getUsers);

/**
 * Create a new clinic user.
 *
 * POST /api/users
 */
router.post("/", createUser);

/**
 * Change a user's role.
 *
 * PUT /api/users/:id/role
 *
 * This route must appear before /:id.
 */
router.put("/:id/role", changeUserRole);

/**
 * Reset a user's password.
 *
 * PUT /api/users/:id/password
 */
router.put("/:id/password", resetUserPassword);

/**
 * Get one user.
 *
 * GET /api/users/:id
 */
router.get("/:id", getUserById);

/**
 * Update one user's name or email.
 *
 * PUT /api/users/:id
 */
router.put("/:id", updateUser);

/**
 * Delete one user.
 *
 * DELETE /api/users/:id
 */
router.delete("/:id", deleteUser);

export default router;
