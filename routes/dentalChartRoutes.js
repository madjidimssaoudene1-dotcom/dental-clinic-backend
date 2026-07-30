import express from "express";

import {
  getPatientDentalChart,
  updateTooth,
} from "../controllers/dentalChartController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/**
 * Get dental chart for one patient.
 */
router.get(
  "/patient/:patientId",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getPatientDentalChart,
);

/**
 * Update one tooth.
 */
router.put(
  "/patient/:patientId/tooth/:toothNumber",
  protect,
  authorizeRoles("admin", "dentist"),
  updateTooth,
);

export default router;
