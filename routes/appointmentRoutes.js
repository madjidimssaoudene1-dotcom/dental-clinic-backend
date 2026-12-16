import express from "express";

import {
  getAppointments,
  getAppointmentById,
  createAppointment,
  createPatientAppointment,
  getMyAppointments,
  updateAppointment,
  deleteAppointment,
} from "../controllers/appointmentController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/**
 * Get appointments belonging to the logged-in patient.
 * GET /api/appointments/my-appointments
 */
router.get(
  "/my-appointments",
  protect,
  authorizeRoles("patient"),
  getMyAppointments,
);

/**
 * Submit an appointment request from a patient account.
 * POST /api/appointments/patient-booking
 */
router.post(
  "/patient-booking",
  protect,
  authorizeRoles("patient"),
  createPatientAppointment,
);

/**
 * Get all appointments.
 * Staff only.
 */
router.get(
  "/",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getAppointments,
);

/**
 * Get one appointment.
 * Staff only.
 */
router.get(
  "/:id",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getAppointmentById,
);

/**
 * Create appointment.
 * Staff only.
 */
router.post(
  "/",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  createAppointment,
);

/**
 * Update appointment.
 * Staff only.
 */
router.put(
  "/:id",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  updateAppointment,
);

/**
 * Delete appointment.
 * Only admin and dentist can delete appointments.
 */
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin", "dentist"),
  deleteAppointment,
);

export default router;
