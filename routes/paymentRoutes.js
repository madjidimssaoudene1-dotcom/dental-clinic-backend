import express from "express";

import {
  getPaymentsByPatient,
  getPaymentsByTreatment,
  createPayment,
} from "../controllers/paymentController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Get all payments for one patient.
router.get(
  "/patient/:patientId",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getPaymentsByPatient,
);

// Get payment history and balance for one treatment.
router.get(
  "/treatment/:treatmentId",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  getPaymentsByTreatment,
);

// Record a new payment.
router.post(
  "/",
  protect,
  authorizeRoles("admin", "dentist", "assistant"),
  createPayment,
);

export default router;
