import express from "express";

import {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient,
} from "../controllers/patientController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * Get all patients.
 * Protected route.
 */
router.get("/", protect, getPatients);

/**
 * Get one patient by ID.
 * Protected route.
 */
router.get("/:id", protect, getPatientById);

/**
 * Create a new patient.
 * Protected route.
 */
router.post("/", protect, createPatient);

/**
 * Update a patient.
 * Protected route.
 */
router.put("/:id", protect, updatePatient);

/**
 * Delete a patient.
 * Protected route.
 */
router.delete("/:id", protect, deletePatient);

export default router;
