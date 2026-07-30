import express from "express";

import {
  getDashboardStats,
  getTodayAppointments,
  getMonthlyRevenue,
} from "../controllers/dashboardController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/**
 * Dashboard statistics.
 */
router.get(
  "/stats",
  protect,
  authorizeRoles("admin", "dentist"),
  getDashboardStats,
);

/**
 * Today's appointments.
 */
router.get(
  "/today-appointments",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getTodayAppointments,
);

/**
 * Monthly revenue report.
 */
router.get(
  "/revenue",
  protect,
  authorizeRoles("admin", "dentist"),
  getMonthlyRevenue,
);

export default router;
