import express from "express";

import {
  getAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} from "../controllers/appointmentController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/**
 * Get all appointments.
 */
router.get(
  "/",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getAppointments,
);

/**
 * Get one appointment.
 */
router.get(
  "/:id",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getAppointmentById,
);

/**
 * Create appointment.
 */
router.post(
  "/",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  createAppointment,
);

/**
 * Update appointment.
 */
router.put(
  "/:id",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  updateAppointment,
);

/**
 * Delete appointment.
 *
 * Only admin and dentist can delete appointments.
 */
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin", "dentist"),
  deleteAppointment,
);

export default router;
