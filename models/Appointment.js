import mongoose from "mongoose";

/**
 * Appointment Schema
 * Stores appointment requests and scheduled appointments
 * between patients and dentists.
 */
const appointmentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },

    dentist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    date: {
      type: Date,
      required: [true, "Appointment date is required"],
    },

    reason: {
      type: String,
      required: [true, "Appointment reason is required"],
      trim: true,
    },

    status: {
      type: String,
      enum: ["pending", "scheduled", "completed", "cancelled"],
      default: "scheduled",
    },

    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

const Appointment = mongoose.model("Appointment", appointmentSchema);

export default Appointment;
