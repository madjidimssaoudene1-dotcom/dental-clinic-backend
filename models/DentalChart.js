import mongoose from "mongoose";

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
      min: 1,
      max: 32,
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
