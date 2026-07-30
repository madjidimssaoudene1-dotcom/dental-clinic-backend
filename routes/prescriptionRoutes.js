import express from "express";

import {
  createPrescription,
  getPatientPrescriptions,
} from "../controllers/prescriptionController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/**
 * Create prescription.
 */
router.post(
  "/",
  protect,
  authorizeRoles("admin", "dentist"),
  createPrescription,
);

/**
 * Get prescriptions for one patient.
 */
router.get(
  "/patient/:patientId",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getPatientPrescriptions,
);

export default router;
