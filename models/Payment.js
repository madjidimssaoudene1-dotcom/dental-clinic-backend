import mongoose from "mongoose";

/**
 * Payment Schema
 * Stores individual payments made toward a patient's treatment.
 * A treatment can have multiple payment records.
 */
const paymentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },

    treatment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Treatment",
      required: true,
    },

    receivedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    amount: {
      type: Number,
      required: [true, "Payment amount is required"],
      min: [0.01, "Payment amount must be greater than zero"],
    },

    paymentMethod: {
      type: String,
      enum: ["cash", "card", "bank-transfer"],
      default: "cash",
    },

    date: {
      type: Date,
      default: Date.now,
    },

    notes: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

// Improve payment history queries.
paymentSchema.index({ patient: 1, date: -1 });
paymentSchema.index({ treatment: 1, date: -1 });

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
