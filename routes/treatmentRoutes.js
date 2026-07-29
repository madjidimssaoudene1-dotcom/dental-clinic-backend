import express from "express";

import {
  getTreatments,
  getTreatmentById,
  getTreatmentsByPatient,
  createTreatment,
  updateTreatment,
  deleteTreatment,
} from "../controllers/treatmentController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get(
  "/",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getTreatments,
);

router.get(
  "/patient/:patientId",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getTreatmentsByPatient,
);

router.get(
  "/:id",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getTreatmentById,
);

/**
 * Create treatment.
 *
 * Only admin and dentist can add treatments.
 */
router.post("/", protect, authorizeRoles("admin", "dentist"), createTreatment);

/**
 * Update treatment.
 */
router.put(
  "/:id",
  protect,
  authorizeRoles("admin", "dentist"),
  updateTreatment,
);

/**
 * Delete treatment.
 */
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin", "dentist"),
  deleteTreatment,
);

export default router;
