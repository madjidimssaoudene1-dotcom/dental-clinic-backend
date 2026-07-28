import express from "express";

import {
  getAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} from "../controllers/appointmentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * Get all appointments.
 */
router.get("/", protect, getAppointments);

/**
 * Get one appointment.
 */
router.get("/:id", protect, getAppointmentById);

/**
 * Create an appointment.
 */
router.post("/", protect, createAppointment);

/**
 * Update an appointment.
 */
router.put("/:id", protect, updateAppointment);

/**
 * Delete an appointment.
 */
router.delete("/:id", protect, deleteAppointment);

export default router;
