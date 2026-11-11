
import mongoose from "mongoose";

/**
 * Valid FDI tooth numbers for permanent adult teeth.
 */
const validToothNumbers = [
  11, 12, 13, 14, 15, 16, 17, 18,
  21, 22, 23, 24, 25, 26, 27, 28,
  31, 32, 33, 34, 35, 36, 37, 38,
  41, 42, 43, 44, 45, 46, 47, 48,
];

/**
 * Dental Chart Schema
 * Stores information about each tooth for a patient.
 */
const dentalChartSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },

    toothNumber: {
      type: Number,
      required: true,
      enum: validToothNumbers,
    },

    condition: {
      type: String,
      enum: [
        "healthy",
        "cavity",
        "filled",
        "missing",
        "crown",
        "root-canal",
        "implant",
      ],
      default: "healthy",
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

/**
 * Prevent duplicate tooth records
 * for the same patient.
 */
dentalChartSchema.index(
  {
    patient: 1,
    toothNumber: 1,
  },
  {
    unique: true,
  },
);

const DentalChart = mongoose.model("DentalChart", dentalChartSchema);

export default DentalChart;
