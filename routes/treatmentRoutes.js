import express from "express";

import {
  getTreatments,
  getTreatmentById,
  createTreatment,
  updateTreatment,
  deleteTreatment,
} from "../controllers/treatmentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * Get all treatments.
 */
router.get("/", protect, getTreatments);

/**
 * Get one treatment.
 */
router.get("/:id", protect, getTreatmentById);

/**
 * Create a treatment.
 */
router.post("/", protect, createTreatment);

/**
 * Update a treatment.
 */
router.put("/:id", protect, updateTreatment);

/**
 * Delete a treatment.
 */
router.delete("/:id", protect, deleteTreatment);

export default router;
