import express from "express";

import upload from "../middleware/uploadMiddleware.js";
import { uploadMedicalFile } from "../controllers/uploadController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/**
 * Upload one medical file.
 */
router.post(
  "/",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  upload.single("file"),
  uploadMedicalFile,
);

export default router;
