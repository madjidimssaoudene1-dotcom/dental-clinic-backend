import mongoose from "mongoose";

/**
 * Treatment Schema
 * Stores treatments performed or planned for a patient.
 */
const treatmentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },

    dentist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    type: {
      type: String,
      required: [true, "Treatment type is required"],
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    cost: {
      type: Number,
      default: 0,
      min: 0,
    },

    status: {
      type: String,
      enum: ["planned", "in-progress", "completed", "cancelled"],
      default: "planned",
    },

    date: {
      type: Date,
      default: Date.now,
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

const Treatment = mongoose.model("Treatment", treatmentSchema);

export default Treatment;
