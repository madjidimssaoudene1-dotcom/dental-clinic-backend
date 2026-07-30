import express from "express";

import {
  getPatients,
  getPatientById,
  getCompletePatientRecord,
  createPatient,
  updatePatient,
  deletePatient,
} from "../controllers/patientController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/**
 * Get all patients.
 * Admin, dentist and assistant can access this route.
 */
router.get(
  "/",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getPatients,
);

/**
 * Get complete patient record.
 */
router.get(
  "/:id/full-record",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getCompletePatientRecord,
);

/**
 * Get one patient by ID.
 */
router.get(
  "/:id",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getPatientById,
);

/**
 * Create a new patient.
 */
router.post(
  "/",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  createPatient,
);

/**
 * Update a patient.
 */
router.put(
  "/:id",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  updatePatient,
);

/**
 * Delete a patient.
 *
 * Only admin can delete patients.
 */
router.delete("/:id", protect, authorizeRoles("admin"), deletePatient);

export default router;
