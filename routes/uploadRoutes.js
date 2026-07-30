import express from "express";

import upload from "../middleware/uploadMiddleware.js";

import {
  uploadMedicalFile,
  getPatientDocuments,
  deleteMedicalDocument,
} from "../controllers/uploadController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/**
 * Upload a medical document for one patient.
 *
 * POST /api/uploads/patient/:patientId
 */
router.post(
  "/patient/:patientId",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  upload.single("file"),
  uploadMedicalFile,
);

/**
 * Get all documents belonging to one patient.
 *
 * GET /api/uploads/patient/:patientId
 */
router.get(
  "/patient/:patientId",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getPatientDocuments,
);

/**
 * Delete a medical document.
 *
 * Only admin and dentist can delete files.
 *
 * DELETE /api/uploads/:id
 */
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin", "dentist"),
  deleteMedicalDocument,
);

export default router;
