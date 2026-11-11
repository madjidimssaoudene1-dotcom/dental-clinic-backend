import mongoose from "mongoose";

import Payment from "../models/Payment.js";
import Patient from "../models/Patient.js";
import Treatment from "../models/Treatment.js";

/**
 * Get all payments belonging to one patient.
 * Returns payment history and total amount paid.
 */
export const getPaymentsByPatient = async (req, res) => {
  try {
    const { patientId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(patientId)) {
      return res.status(400).json({
        message: "Invalid patient ID",
      });
    }

    const patient = await Patient.findById(patientId);

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    const payments = await Payment.find({
      patient: patientId,
    })
      .populate("treatment", "type cost date")
      .populate("receivedBy", "name")
      .sort({ date: -1 });

    const totalPaid = payments.reduce(
      (total, payment) => total + payment.amount,
      0,
    );

    res.status(200).json({
      patient: {
        id: patient._id,
        firstName: patient.firstName,
        lastName: patient.lastName,
      },
      count: payments.length,
      totalPaid,
      payments,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Get payment history for one treatment.
 * Calculates the total paid and remaining balance.
 */
export const getPaymentsByTreatment = async (req, res) => {
  try {
    const { treatmentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(treatmentId)) {
      return res.status(400).json({
        message: "Invalid treatment ID",
      });
    }

    const treatment = await Treatment.findById(treatmentId);

    if (!treatment) {
      return res.status(404).json({
        message: "Treatment not found",
      });
    }

    const payments = await Payment.find({
      treatment: treatmentId,
    })
      .populate("receivedBy", "name")
      .sort({ date: -1 });

    const totalPaid = payments.reduce(
      (total, payment) => total + payment.amount,
      0,
    );

    const remainingBalance = Math.max(treatment.cost - totalPaid, 0);

    let paymentStatus = "unpaid";

    if (totalPaid >= treatment.cost) {
      paymentStatus = "paid";
    } else if (totalPaid > 0) {
      paymentStatus = "partially-paid";
    }

    res.status(200).json({
      treatment: {
        id: treatment._id,
        type: treatment.type,
        cost: treatment.cost,
      },
      totalPaid,
      remainingBalance,
      paymentStatus,
      count: payments.length,
      payments,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * Create a payment.
 * Verifies the patient and treatment,
 * then prevents payments exceeding the remaining balance.
 */
export const createPayment = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const { patient, treatment, amount, paymentMethod, date, notes } = req.body;

    // Validate required information.
    if (!patient || !treatment || amount === undefined) {
      return res.status(400).json({
        message: "Patient, treatment, and payment amount are required",
      });
    }

    // Validate MongoDB IDs.
    if (
      !mongoose.Types.ObjectId.isValid(patient) ||
      !mongoose.Types.ObjectId.isValid(treatment)
    ) {
      return res.status(400).json({
        message: "Invalid patient or treatment ID",
      });
    }

    // Validate payment amount.
    const paymentAmount = Number(amount);

    if (!Number.isFinite(paymentAmount) || paymentAmount <= 0) {
      return res.status(400).json({
        message: "Payment amount must be greater than zero",
      });
    }

    // Validate payment date if provided.
    if (date && Number.isNaN(new Date(date).getTime())) {
      return res.status(400).json({
        message: "Invalid payment date",
      });
    }

    // Validate payment method.
    const allowedMethods = ["cash", "card", "bank-transfer"];

    if (paymentMethod && !allowedMethods.includes(paymentMethod)) {
      return res.status(400).json({
        message: "Invalid payment method",
      });
    }

    let createdPayment;
    let updatedTotalPaid;
    let remainingBalance;

    // Use a transaction to protect the balance calculation
    // if two payments are submitted at nearly the same time.
    await session.withTransaction(async () => {
      const patientExists = await Patient.findById(patient).session(session);

      if (!patientExists) {
        throw new Error("PATIENT_NOT_FOUND");
      }

      const treatmentExists =
        await Treatment.findById(treatment).session(session);

      if (!treatmentExists) {
        throw new Error("TREATMENT_NOT_FOUND");
      }

      // Ensure the treatment belongs to the selected patient.
      if (treatmentExists.patient.toString() !== patient) {
        throw new Error("TREATMENT_PATIENT_MISMATCH");
      }

      // Calculate all previous payments for this treatment.
      const paymentSummary = await Payment.aggregate([
        {
          $match: {
            treatment: treatmentExists._id,
          },
        },
        {
          $group: {
            _id: null,
            totalPaid: {
              $sum: "$amount",
            },
          },
        },
      ]).session(session);

      const previousTotalPaid = paymentSummary[0]?.totalPaid || 0;

      remainingBalance = treatmentExists.cost - previousTotalPaid;

      // Prevent overpayment.
      if (paymentAmount > remainingBalance + 0.000001) {
        throw new Error("PAYMENT_EXCEEDS_BALANCE");
      }

      // Save the payment.
      const payments = await Payment.create(
        [
          {
            patient,
            treatment,
            receivedBy: req.user._id,
            amount: paymentAmount,
            paymentMethod: paymentMethod || "cash",
            date: date || Date.now(),
            notes: notes || "",
          },
        ],
        { session },
      );

      createdPayment = payments[0];

      updatedTotalPaid = previousTotalPaid + paymentAmount;
      remainingBalance = Math.max(treatmentExists.cost - updatedTotalPaid, 0);
    });

    res.status(201).json({
      message: "Payment recorded successfully",
      payment: createdPayment,
      totalPaid: updatedTotalPaid,
      remainingBalance,
    });
  } catch (error) {
    if (error.message === "PATIENT_NOT_FOUND") {
      return res.status(404).json({
        message: "Patient not found",
      });
    }

    if (error.message === "TREATMENT_NOT_FOUND") {
      return res.status(404).json({
        message: "Treatment not found",
      });
    }

    if (error.message === "TREATMENT_PATIENT_MISMATCH") {
      return res.status(400).json({
        message: "This treatment does not belong to the selected patient",
      });
    }

    if (error.message === "PAYMENT_EXCEEDS_BALANCE") {
      return res.status(400).json({
        message: "Payment amount exceeds the remaining balance",
      });
    }

    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  } finally {
    await session.endSession();
  }
};
